import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';
import {
  FlowchartProgressSummary,
  getProjectFlowchartProgress
} from 'src/app/shared/desk-tracker.util';
import { withFileToken } from 'src/app/shared/file-url';

type LifecycleFilter = 'ALL' | 'APPROVAL' | 'CASHBOOK' | 'YEAR1' | 'YEAR2' | 'READY' | 'COMPLETED' | 'REJECTED';

@Component({
  selector: 'app-project-progress',
  templateUrl: './project-progress.component.html',
  styleUrls: ['./project-progress.component.scss']
})
export class ProjectProgressComponent implements OnInit {
  @ViewChild('receiptModal') receiptModal: any;
  url = environment.base_url;

  loggedRoleCode: number = 4;
  loggedEmpCode: number = 0;
  loggedDeptCode: number = 0;

  allProposals: any[] = [];
  filteredProposals: any[] = [];
  selectedTranNo: number | null = null;
  statusFilter: LifecycleFilter = 'ALL';
  searchQuery: string = '';
  loading: boolean = false;

  expandedMap: { [tranNo: number]: boolean } = {};
  safeReceiptUrl: SafeResourceUrl = null;
  activeReceiptRawUrl: string = '';
  activeDocTitle: string = 'दस्तऐवज प्रीव्ह्यू (Document Preview)';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      this.loggedEmpCode = Number(user?.EMP_CODE || 0);
      this.loggedRoleCode = Number(user?.employee?.[0]?.empRole?.CODE || 4);
      this.loggedDeptCode = Number(user?.department?.CODE ?? user?.DPT_CODE ?? 0);
    } catch {
      this.loggedEmpCode = 0;
      this.loggedRoleCode = 4;
      this.loggedDeptCode = 0;
    }

    this.route.queryParams.subscribe(params => {
      const t = Number(params['tranNo']);
      this.selectedTranNo = Number.isFinite(t) && t > 0 ? t : null;
      if (this.selectedTranNo) {
        this.expandedMap[this.selectedTranNo] = true;
      }
      this.applyFilters();
    });

    this.loadProgress();
  }

  loadProgress(): void {
    this.loading = true;
    this.http.post<any>(this.url + '/proposal/progressList', {
      roleCode: this.loggedRoleCode,
      empCode: this.loggedEmpCode,
      deptCode: this.loggedDeptCode
    }).subscribe({
      next: (resp) => {
        const list = Array.isArray(resp?.data) ? resp.data : [];
        this.allProposals = list.map((p: any) => {
          const flow: FlowchartProgressSummary = getProjectFlowchartProgress(p);
          return {
            ...p,
            flow
          };
        });

        // Auto-expand if filtered to a single proposal or if only 1-2 proposals exist
        if (this.selectedTranNo) {
          this.expandedMap[this.selectedTranNo] = true;
        } else if (this.allProposals.length <= 2) {
          this.allProposals.forEach(p => {
            this.expandedMap[Number(p.TRAN_NO)] = true;
          });
        }

        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.allProposals = [];
        this.filteredProposals = [];
        this.loading = false;
      }
    });
  }

  private numVal(v: any): number {
    const n = Number(String(v ?? '0').replace(/,/g, ''));
    return Number.isFinite(n) ? n : 0;
  }

  get totalCount(): number { return this.allProposals.length; }
  get approvalPhaseCount(): number {
    return this.allProposals.filter(p => p.flow?.lifecyclePhaseKey === 'APPROVAL' || p.flow?.lifecyclePhaseKey === 'CASHBOOK').length;
  }
  get executionPhaseCount(): number {
    return this.allProposals.filter(p => p.flow?.lifecyclePhaseKey === 'YEAR1' || p.flow?.lifecyclePhaseKey === 'YEAR2').length;
  }
  get completedOrReadyCount(): number {
    return this.allProposals.filter(p => p.flow?.lifecyclePhaseKey === 'COMPLETED' || p.flow?.lifecyclePhaseKey === 'READY').length;
  }

  setFilter(f: LifecycleFilter) {
    this.statusFilter = f;
    this.applyFilters();
  }

  clearTranSelection() {
    this.selectedTranNo = null;
    this.router.navigate([], { relativeTo: this.route, queryParams: {} });
    this.applyFilters();
  }

  applyFilters(): void {
    const q = (this.searchQuery || '').trim().toLowerCase();
    this.filteredProposals = (this.allProposals || []).filter(p => {
      if (this.selectedTranNo && Number(p.TRAN_NO) !== this.selectedTranNo) {
        return false;
      }
      const key = p.flow?.lifecyclePhaseKey;
      if (this.statusFilter !== 'ALL') {
        if (this.statusFilter === 'READY') {
          if (key !== 'READY' && key !== 'COMPLETED') return false;
        } else if (key !== this.statusFilter) {
          return false;
        }
      }

      if (!q) return true;
      return (
        String(p.TRAN_NO || '').includes(q) ||
        String(p.PROJECT_NAME || '').toLowerCase().includes(q) ||
        String(p.SHORT_NAME || '').toLowerCase().includes(q) ||
        String(p.department?.NAME || '').toLowerCase().includes(q) ||
        String(p.scheme?.NAME || '').toLowerCase().includes(q) ||
        String(p.flow?.cashbookInfo?.bankName || '').toLowerCase().includes(q)
      );
    });
  }

  toggleDetails(tranNo: number): void {
    this.expandedMap[tranNo] = !this.expandedMap[tranNo];
  }

  openRequests: { [key: string]: boolean } = {};
  private reqKey(tranNo: number, rq: any): string { return `${tranNo}_${rq.kind}_${rq.code}`; }
  toggleRequest(tranNo: number, rq: any): void {
    const k = this.reqKey(tranNo, rq);
    this.openRequests[k] = !this.openRequests[k];
  }
  isRequestOpen(tranNo: number, rq: any): boolean {
    return !!this.openRequests[this.reqKey(tranNo, rq)];
  }

  isExpanded(tranNo: number): boolean {
    return !!this.expandedMap[tranNo];
  }

  phaseDoneCount(steps: any[]): number {
    if (!Array.isArray(steps)) return 0;
    return steps.filter(s => s.state === 'completed' || s.state === 'skipped').length;
  }

  money(v: any): string {
    return '₹ ' + this.numVal(v).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  formatDate(raw: any): string {
    if (!raw) return '-';
    const s = String(raw).trim();
    if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}$/.test(s)) return s;
    const d = new Date(s);
    if (!isNaN(d.getTime())) {
      const dd = String(d.getDate()).padStart(2, '0');
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      return `${dd}/${mm}/${d.getFullYear()}`;
    }
    return s;
  }

  openDocPreview(path: string, title?: string): void {
    if (!path) return;
    const tokenized = withFileToken(this.url + '/' + path);
    this.activeDocTitle = title || 'दस्तऐवज प्रीव्ह्यू (Uploaded Document)';
    this.activeReceiptRawUrl = tokenized;
    this.safeReceiptUrl = this.sanitizer.bypassSecurityTrustResourceUrl(tokenized);
    this.receiptModal?.show();
  }

  navigateStepAction(routePath: string, p: any): void {
    if (!routePath) return;
    if (routePath === '/MyProjectProposal/piAllHistory') {
      this.router.navigate(['/MyProjectProposal/piAllHistory'], {
        queryParams: { empCode: p.EMP_CODE || undefined }
      });
      return;
    }
    this.router.navigateByUrl(routePath);
  }

  openProposalDetail(tranNo: number): void {
    this.router.navigateByUrl('/fundingproposal/approved/' + tranNo);
  }

  openPiHistory(p: any): void {
    this.router.navigate(['/MyProjectProposal/piAllHistory'], {
      queryParams: { empCode: p?.EMP_CODE || undefined }
    });
  }

  openCompletionPage(tranNo: number): void {
    this.router.navigateByUrl('/finalProjectReport/finalProjectCompletionReport/' + tranNo);
  }
}
