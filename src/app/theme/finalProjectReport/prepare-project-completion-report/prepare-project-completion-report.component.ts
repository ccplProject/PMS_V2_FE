import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
import { PrepareProjectCompletionReportService } from './prepare-project-completion-report.service';

@Component({
  selector: 'app-prepare-project-completion-report',
  templateUrl: './prepare-project-completion-report.component.html',
  styleUrls: ['./prepare-project-completion-report.component.scss']
})
export class PrepareProjectCompletionReportComponent implements OnInit {
  pmsColumns: PmsGridColumn[] = [
    { title: 'Action', actions: true, width: 150 },
    { title: 'Project No.', data: 'TRAN_NO', width: 95 },
    { title: 'PI Name', data: 'SHORT_NAME' },
    { title: 'Department', data: 'department.NAME' },
    { title: 'Scheme Name', data: 'scheme.NAME' },
    { title: 'Project Title', data: 'PROJECT_NAME' },
    { title: 'Funding Agency', data: 'funAjency.NAME' },
    { title: 'Duration / Years', data: 'durationLabel', align: 'center' },
    { title: 'Sanctioned vs Received', data: 'grantSummary', align: 'right' },
    { title: 'Yearly Reports', data: 'yearlyProgressLabel', align: 'center' },
    { title: 'Completion Status', data: 'statusLabel', align: 'center' }
  ];

  allRows: any[] = [];
  interfacevariable: any[] = [];
  activeFilter: 'ALL' | 'READY' | 'COMPLETED' | 'PENDING_SECOND_YEAR' = 'ALL';
  loading: boolean = false;
  roleCode: number = 4;

  summary = {
    total: 0,
    ready: 0,
    completed: 0,
    pending: 0
  };

  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;

  constructor(
    private _finalReport: PrepareProjectCompletionReportService,
    public router: Router,
  ) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  pmsAjax = (params: any, callback: any) => {
    callback({
      recordsTotal: this.interfacevariable.length,
      recordsFiltered: this.interfacevariable.length,
      data: []
    });
  };

  pmsRows = () => this.interfacevariable || [];

  loadProjects(): void {
    const rawUser = localStorage.getItem('user');
    const user = rawUser ? JSON.parse(rawUser) : {};
    this.roleCode = Number(user?.employee?.[0]?.empRole?.CODE || 4);
    const filters = {
      roleCode: this.roleCode,
      empCode: user?.EMP_CODE ? Number(user.EMP_CODE) : undefined,
      deptCode: user?.department?.CODE ? Number(user.department.CODE) : undefined
    };

    this.loading = true;
    this._finalReport.getCompletionList(filters).subscribe({
      next: (rows) => {
        this.allRows = (rows || []).map((r: any) => {
          const rd = r.readiness || {};
          const sanc = Number(rd.totalSanctioned || 0).toLocaleString('en-IN');
          const rec = Number(rd.totalReceived || 0).toLocaleString('en-IN');
          return {
            ...r,
            durationLabel: `${r.PROJECT_PERIOD || 12} Months (${rd.expectedYears || 1} Yr)`,
            grantSummary: `₹${rec} / ₹${sanc}`,
            yearlyProgressLabel: `${rd.yearlyReportCount || 0} / ${rd.expectedYears || 1}`,
            statusLabel:
              r.completionState === 'COMPLETED'
                ? 'पूर्ण (Completed)'
                : r.completionState === 'READY'
                  ? 'तयार (Ready)'
                  : 'अपूर्ण (2nd Year Pending)'
          };
        });

        this.summary = {
          total: this.allRows.length,
          ready: this.allRows.filter(x => x.completionState === 'READY').length,
          completed: this.allRows.filter(x => x.completionState === 'COMPLETED').length,
          pending: this.allRows.filter(x => x.completionState === 'PENDING_SECOND_YEAR').length
        };

        this.applyFilter(this.activeFilter);
        this.loading = false;
      },
      error: () => {
        this.allRows = [];
        this.interfacevariable = [];
        this.loading = false;
      }
    });
  }

  setFilter(mode: 'ALL' | 'READY' | 'COMPLETED' | 'PENDING_SECOND_YEAR'): void {
    this.applyFilter(mode);
  }

  private applyFilter(mode: 'ALL' | 'READY' | 'COMPLETED' | 'PENDING_SECOND_YEAR'): void {
    this.activeFilter = mode;
    this.interfacevariable =
      mode === 'ALL'
        ? [...this.allRows]
        : this.allRows.filter(r => r.completionState === mode);
  }

  openCompletionReport(row: any): void {
    if (!row || !row.TRAN_NO) return;
    if (row.completionState === 'PENDING_SECOND_YEAR') {
      this.showPendingChecklist(row);
      return;
    }
    this.router.navigateByUrl('/finalProjectReport/finalProjectCompletionReport/' + row.TRAN_NO);
  }

  viewClickHandler(row: any): void {
    const id = row && typeof row === 'object' ? row.TRAN_NO : row;
    this.router.navigateByUrl('/finalProjectReport/finalProjectCompletionReport/' + id);
  }

  showPendingChecklist(row: any): void {
    const checks: any[] = row?.readiness?.checklist || [];
    const htmlItems = checks.map(c => {
      const icon = c.done ? '✅' : '⏳';
      const cls = c.done ? '#1e7e34' : '#b21f2d';
      return `<li style="margin-bottom:6px;color:${cls};text-align:left;">${icon} <strong>${c.label}</strong><br/><small style="color:#495057;">${c.detail}</small></li>`;
    }).join('');

    Swal.fire({
      title: `प्रकल्प क्र. ${row.TRAN_NO} — २ऱ्या वर्षाचे टप्पे अपूर्ण`,
      html: `
        <p style="font-size:13px;text-align:left;color:#333;">
          अंतिम <strong>२ऱ्या वर्षापर्यंतचे सर्व टप्पे</strong> पूर्ण झाल्यावरच <strong>Project Completion Report</strong> तयार करता येईल:
        </p>
        <ul style="padding-left:16px;font-size:12.5px;list-style:none;">${htmlItems}</ul>
      `,
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'तपशील / स्थिती पहा',
      cancelButtonText: 'बंद करा',
      confirmButtonColor: '#0f459b'
    }).then((res) => {
      if (res.isConfirmed) {
        this.router.navigateByUrl('/finalProjectReport/finalProjectCompletionReport/' + row.TRAN_NO);
      }
    });
  }
}
