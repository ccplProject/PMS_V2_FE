import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';
import { getCurrentDeskInfo } from 'src/app/shared/desk-tracker.util';
import { withFileToken } from 'src/app/shared/file-url';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-pi-all-history',
  templateUrl: './pi-all-history.component.html',
  styleUrls: ['./pi-all-history.component.scss']
})
export class PiAllHistoryComponent implements OnInit {
  url = environment.base_url;

  loggedUser: any = null;
  loggedRoleCode: number = 4;
  loggedEmpCode: number = 0;
  canSwitchPi: boolean = false;

  piList: any[] = [];
  selectedEmpCode: any = null;

  piProfile: any = {
    EMP_CODE: null,
    NAME: '-',
    DEPARTMENT: '-',
    EMAIL: '',
    CONTACT: ''
  };

  summary: any = {
    totalProposals: 0,
    ongoingCount: 0,
    completedCount: 0,
    rejectedCount: 0,
    pendingCount: 0,
    totalProposedAmt: 0,
    totalSanctionedAmt: 0,
    totalReceivedAmt: 0,
    totalSpentAmt: 0,
    totalBalanceAmt: 0,
    totalSanctionOrders: 0
  };

  allProposals: any[] = [];
  filteredProposals: any[] = [];
  allPastSanctions: any[] = [];
  filteredPastSanctions: any[] = [];

  activeSection: 'proposals' | 'sanctions' = 'proposals';
  statusFilter: 'ALL' | 'ONGOING' | 'COMPLETED' | 'PENDING' | 'REJECTED' = 'ALL';
  selectedYear: string = 'ALL';
  academicYears: string[] = [];
  searchText: string = '';

  loading: boolean = false;
  loadingPiList: boolean = false;
  selectedProposal: any = null;
  showPdfModal: boolean = false;
  isGeneratingPdf: boolean = false;
  currentDate: Date = new Date();

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const rawUser = localStorage.getItem('user');
    if (rawUser) {
      try {
        this.loggedUser = JSON.parse(rawUser);
        this.loggedEmpCode = Number(this.loggedUser?.EMP_CODE || 0);
        this.loggedRoleCode = Number(this.loggedUser?.employee?.[0]?.empRole?.CODE || 4);
      } catch {
        this.loggedUser = null;
      }
    }

    // Roles other than PI (role 4) can inspect any researcher's full history
    this.canSwitchPi = this.loggedRoleCode !== 4;

    this.route.queryParams.subscribe(params => {
      const qEmpCode = params['empCode'] ? Number(params['empCode']) : 0;
      const qPiName = params['piName'] ? String(params['piName']).trim() : '';

      if (qEmpCode > 0) {
        this.selectedEmpCode = qEmpCode;
        this.loadPiHistory(qEmpCode, qPiName);
      } else if (qPiName) {
        this.loadPiHistory(undefined, qPiName);
      } else if (this.loggedEmpCode > 0 && !this.canSwitchPi) {
        this.selectedEmpCode = this.loggedEmpCode;
        this.loadPiHistory(this.loggedEmpCode, this.loggedUser?.NAME);
      } else if (this.loggedEmpCode > 0 && this.loggedRoleCode === 7) {
        // HOD might also have own proposals; still allow switching across directory
        this.selectedEmpCode = this.loggedEmpCode;
        this.loadPiHistory(this.loggedEmpCode, this.loggedUser?.NAME);
      }

      if (this.canSwitchPi) {
        this.loadPiDirectory(!qEmpCode && !qPiName);
      }
    });
  }

  loadPiDirectory(autoSelectFirstIfEmpty: boolean = false): void {
    this.loadingPiList = true;
    this.http.get<any[]>(this.url + '/proposal/piList').subscribe({
      next: (list) => {
        this.piList = (list || []).map(p => ({
          ...p,
          displayLabel: `${p.NAME} (${p.DEPARTMENT}) - ${p.totalProposals} प्रकल्प`
        }));
        this.loadingPiList = false;

        if (autoSelectFirstIfEmpty && (!this.allProposals || this.allProposals.length === 0) && this.piList.length > 0) {
          const own = this.piList.find(p => Number(p.EMP_CODE) === this.loggedEmpCode);
          const pick = own || this.piList[0];
          this.selectedEmpCode = pick.EMP_CODE;
          this.loadPiHistory(pick.EMP_CODE, pick.NAME);
        }
      },
      error: () => {
        this.loadingPiList = false;
      }
    });
  }

  onSelectPi(empCode: any): void {
    if (!empCode) return;
    const match = this.piList.find(p => Number(p.EMP_CODE) === Number(empCode));
    this.loadPiHistory(Number(empCode), match?.NAME);
  }

  loadPiHistory(empCode?: number, empName?: string): void {
    this.loading = true;
    this.http.post<any>(this.url + '/proposal/piHistory', {
      empCode: empCode || undefined,
      empName: empName || undefined
    }).subscribe({
      next: (res) => {
        this.piProfile = res?.piProfile || this.piProfile;
        this.summary = res?.summary || this.summary;
        this.allProposals = (res?.proposals || []).map((p: any) => ({
          ...p,
          desk: getCurrentDeskInfo(p),
          academicYear: this.deriveAcademicYear(p)
        }));
        this.allPastSanctions = (res?.pastSanctions || []).map((s: any) => ({
          ...s,
          academicYear: this.deriveSanctionYear(s)
        }));

        const yrSet = new Set<string>();
        this.allProposals.forEach(p => { if (p.academicYear) yrSet.add(p.academicYear); });
        this.allPastSanctions.forEach(s => { if (s.academicYear) yrSet.add(s.academicYear); });
        this.academicYears = Array.from(yrSet).sort((a, b) => b.localeCompare(a));

        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.allProposals = [];
        this.allPastSanctions = [];
        this.applyFilters();
        this.loading = false;
      }
    });
  }

  deriveAcademicYear(p: any): string {
    const raw = p.SANCTION_DATE || p.PROJECT_START_DATE || p.SYSADD_DATETIME;
    return this.yearFromRawDate(raw);
  }

  deriveSanctionYear(s: any): string {
    if (s.YEAR && /^\d{4}-\d{4}$/.test(String(s.YEAR).trim())) {
      return String(s.YEAR).trim();
    }
    return this.yearFromRawDate(s.SANCTION_DATE);
  }

  private yearFromRawDate(raw: any): string {
    if (!raw) return '2026-2027';
    const str = String(raw).trim();
    const ddmmyyyy = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
    if (ddmmyyyy) {
      const m = parseInt(ddmmyyyy[2], 10);
      const y = parseInt(ddmmyyyy[3], 10);
      return m >= 4 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
    }
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) {
      const y = parsed.getFullYear();
      const m = parsed.getMonth() + 1;
      return m >= 4 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
    }
    const yrMatch = str.match(/\b(20\d\d)\b/);
    if (yrMatch) {
      const y = parseInt(yrMatch[1], 10);
      return `${y}-${y + 1}`;
    }
    return '2026-2027';
  }

  setStatusFilter(status: 'ALL' | 'ONGOING' | 'COMPLETED' | 'PENDING' | 'REJECTED'): void {
    this.statusFilter = status;
    this.applyFilters();
  }

  applyFilters(): void {
    const q = (this.searchText || '').trim().toLowerCase();
    const yr = this.selectedYear;

    this.filteredProposals = this.allProposals.filter(p => {
      if (this.statusFilter !== 'ALL' && p.STATUS_CATEGORY !== this.statusFilter) return false;
      if (yr !== 'ALL' && p.academicYear !== yr) return false;
      if (!q) return true;
      const hay = `${p.TRAN_NO} ${p.PROJECT_NAME || ''} ${p.SCHEME || ''} ${p.AGENCY || ''} ${p.DEPARTMENT || ''}`.toLowerCase();
      return hay.includes(q);
    });

    this.filteredPastSanctions = this.allPastSanctions.filter(s => {
      if (this.statusFilter !== 'ALL' && s.STATUS_CATEGORY !== this.statusFilter) return false;
      if (yr !== 'ALL' && s.academicYear !== yr) return false;
      if (!q) return true;
      const hay = `${s.TRAN_NO} ${s.PROJECT_NAME || ''} ${s.SCHEME || ''} ${s.FUNDING_AGENCY || ''} ${s.OUTWARD_NUMBER || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }

  statusLabel(cat: string): string {
    switch (cat) {
      case 'COMPLETED': return 'पूर्ण झालेला (Completed)';
      case 'ONGOING': return 'मंजूर / चालू (Ongoing)';
      case 'REJECTED': return 'नाकारलेला (Rejected)';
      default: return 'मंजुरी प्रक्रियेत (Pending)';
    }
  }

  statusClass(cat: string): string {
    switch (cat) {
      case 'COMPLETED': return 'status-completed';
      case 'ONGOING': return 'status-ongoing';
      case 'REJECTED': return 'status-rejected';
      default: return 'status-pending';
    }
  }

  channelStatusLabel(code: any): string {
    if (code == 1) return 'मंजूर (Approved)';
    if (code == 2) return 'नाकारले / क्वेरी (Rejected)';
    return 'प्रलंबित (Pending)';
  }

  openDetailModal(proposal: any): void {
    this.selectedProposal = proposal;
  }

  closeDetailModal(): void {
    this.selectedProposal = null;
  }

  fileLink(relativePath: string): string {
    if (!relativePath) return '';
    const clean = String(relativePath).replace(/^\/+/, '');
    return withFileToken(`${this.url}/${clean}`);
  }

  openPdfPreview(): void {
    this.currentDate = new Date();
    this.showPdfModal = true;
  }

  closePdfPreview(): void {
    this.showPdfModal = false;
  }

  downloadPdfFile(): void {
    const element = document.getElementById('piHistoryPdfSheet');
    if (!element) return;
    this.isGeneratingPdf = true;

    html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#ffffff' }).then(canvas => {
      const pdf = new jsPDF('l', 'mm', 'a4');
      const margin = 8;
      const printableW = 297 - margin * 2;
      const printableH = 210 - margin * 2;
      const imgH = (canvas.height * printableW) / canvas.width;
      const imgData = canvas.toDataURL('image/png');

      if (imgH <= printableH) {
        pdf.addImage(imgData, 'PNG', margin, margin, printableW, imgH);
      } else {
        let heightLeft = imgH;
        let pos = margin;
        pdf.addImage(imgData, 'PNG', margin, pos, printableW, imgH);
        heightLeft -= printableH;
        while (heightLeft > 0) {
          pos -= printableH;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', margin, pos, printableW, imgH);
          heightLeft -= printableH;
        }
      }
      const safeName = (this.piProfile?.NAME || 'PI').replace(/[^a-zA-Z0-9]+/g, '_');
      pdf.save(`PI_All_History_${safeName}.pdf`);
      this.isGeneratingPdf = false;
    }).catch(() => {
      this.isGeneratingPdf = false;
    });
  }

  exportHistoryToExcel(): void {
    const wb = XLSX.utils.book_new();

    const propRows = this.filteredProposals.map(p => ({
      'प्रस्ताव क्र. (Tran No)': p.TRAN_NO,
      'शैक्षणिक वर्ष (Year)': p.academicYear,
      'प्रकल्पाचे नाव (Project Title)': p.PROJECT_NAME,
      'योजना (Scheme)': p.SCHEME,
      'निधी संस्था (Agency)': p.AGENCY,
      'विभाग (Department)': p.DEPARTMENT,
      'कालावधी (Months)': p.PROJECT_PERIOD || '-',
      'सध्याची स्थिती (Status)': this.statusLabel(p.STATUS_CATEGORY),
      'सध्याचे टेबल (Desk)': p.desk?.deskTitle || '-',
      'प्रस्तावित निधी (Proposed ₹)': p.PROPOSED_AMOUNT,
      'मंजूर निधी (Sanctioned ₹)': p.SANCTIONED_AMOUNT,
      'जमा / वितरित (Received ₹)': p.RECEIVED_AMOUNT,
      'प्रत्यक्ष खर्च (Spent ₹)': p.SPENT_AMOUNT,
      'शिल्लक निधी (Balance ₹)': p.BALANCE_AMOUNT
    }));

    const sancRows = this.filteredPastSanctions.map(s => ({
      'प्रस्ताव क्र. (Tran No)': s.TRAN_NO,
      'प्रकल्पाचे नाव (Project Title)': s.PROJECT_NAME,
      'योजना (Scheme)': s.SCHEME,
      'निधी संस्था (Agency)': s.FUNDING_AGENCY,
      'वर्ष / टप्पा (Year)': s.YEAR,
      'जावक क्र. (Outward No)': s.OUTWARD_NUMBER || '-',
      'मंजुरी दिनांक (Sanction Date)': s.SANCTION_DATE || '-',
      'मंजूर रक्कम (Sanctioned ₹)': s.SANCTION_AMOUNT,
      'प्राप्त निधी (Received ₹)': s.RECEIVED_AMOUNT,
      'खर्च (Spent ₹)': s.SPENT_AMOUNT,
      'स्थिती (Status)': this.statusLabel(s.STATUS_CATEGORY)
    }));

    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(propRows), 'Proposal_History');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sancRows), 'Past_Sanctions');
    const safeName = (this.piProfile?.NAME || 'PI').replace(/[^a-zA-Z0-9]+/g, '_');
    XLSX.writeFile(wb, `PI_All_History_${safeName}.xlsx`);
  }

  money(v: number): string {
    return '₹ ' + (Number(v) || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
  }
}
