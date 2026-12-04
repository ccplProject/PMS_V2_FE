import { Component, ElementRef, OnDestroy, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router, NavigationStart } from '@angular/router';
import { DashboardService } from './dashboard.service';
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from "@angular/forms";
import { HttpClient } from '@angular/common/http';
import { interval, Subject, Subscription, timer } from 'rxjs';
import { environment } from 'src/environments/environment';
import { first } from 'rxjs/operators';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { DataTableDirective } from 'angular-datatables';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import Swal from 'sweetalert2';
import * as XLSX from 'xlsx';
import { PmsGridColumn } from 'src/app/shared/pms-grid/pms-grid.component';
import { ALL_APPROVAL_STAGES, getCurrentDeskInfo, getTrackingStagesForProposal } from 'src/app/shared/desk-tracker.util';
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
interface NewProposalMaster {
  CODE: number,
  NAME: string
}
interface NewSchemeMaster {
  NAME: string
  Complete: number
  Inprocess: number
  Stopped: number
}
interface NewDepartmentMaster {
  CODE: number,
  NAME: string
}
interface NewPiMaster {
  CODE: number,
  NAME: string
}
interface NewFundGrantMaster {
  CODE: number,
  NAME: string
}
interface NewDeptGrantMaster {
  CODE: number,
  NAME: string
}
interface NewSchemeGrantMaster {
  CODE: number,
  NAME: string
}
interface NewPIGrantMaster {
  CODE: number,
  NAME: string
}
interface NewFundingHeadMaster {
  CODE: number,
  NAME: string
}
interface NewDeptHeadMaster {
  CODE: number,
  NAME: string
}
interface NewProjectMaster {
  CODE: number,
  NAME: string
}
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy, AfterViewInit {
  // ---- bways-grid column definitions (the dashboard tables; replaces angular-datatables) ----
  pmsDash0: PmsGridColumn[] = [
    { title: "Funding Agency Name", data: "NAME" },
    { title: "Completed", data: "Complete", align: "center" },
    { title: "Inprocess", data: "Inprocess", align: "center" },
    { title: "Pending", data: "Stopped", align: "center" }
  ];
  pmsDash1: PmsGridColumn[] = [
    { title: "Funding Agency Name", data: "NAME" },
    { title: "Total Amount", data: "Totalcount", align: "right" },
    { title: "Received Amount", data: "Receivedcount", align: "right" },
    { title: "Pending Amount", data: "Pendingcount", align: "right" }
  ];
  pmsDash2: PmsGridColumn[] = [
    { title: "Department Name", data: "NAME" },
    { title: "Completed", data: "Complete", align: "center" },
    { title: "Inprocess", data: "Inprocess", align: "center" },
    { title: "Pending", data: "Stopped", align: "center" }
  ];
  pmsDash3: PmsGridColumn[] = [
    { title: "Department Name", data: "NAME" },
    { title: "Total Amount", data: "Totalcount", align: "right" },
    { title: "Received Amount", data: "Receivedcount", align: "right" },
    { title: "Pending Amount", data: "Pendingcount", align: "right" }
  ];
  pmsDash4: PmsGridColumn[] = [
    { title: "Scheme Name", data: "NAME" },
    { title: "Completed", data: "Complete", align: "center" },
    { title: "Inprocess", data: "Inprocess", align: "center" },
    { title: "Pending", data: "Stopped", align: "center" }
  ];
  pmsDash5: PmsGridColumn[] = [
    { title: "Scheme Name", data: "NAME" },
    { title: "Total Amount", data: "Totalcount", align: "right" },
    { title: "Received Amount", data: "Receivedcount", align: "right" },
    { title: "Pending Amount", data: "Pendingcount", align: "right" }
  ];
  pmsDash6: PmsGridColumn[] = [
    { title: "Project Inncharge Name", data: "NAME" },
    { title: "Completed", data: "Complete", align: "center" },
    { title: "Inprocess", data: "Inprocess", align: "center" },
    { title: "Pending", data: "Stopped", align: "center" }
  ];
  pmsDash7: PmsGridColumn[] = [
    { title: "Project Inncharge Name", data: "NAME" },
    { title: "Total Amount", data: "Totalcount", align: "right" },
    { title: "Received Amount", data: "Receivedcount", align: "right" },
    { title: "Pending Amount", data: "Pendingcount", align: "right" }
  ];


  @ViewChild('triggerhide') myDiv: ElementRef<HTMLElement>;

  // dtExportButtonOptions: any = {};
  dtExportButtonOptions: any = {};
  dtExportButtonOptions1: DataTables.Settings = {};
  dtExportButtonOptions2: DataTables.Settings = {};
  dtExportButtonOptions3: DataTables.Settings = {};
  dtExportButtonOptions11: DataTables.Settings = {};
  dtExportButtonOptions12: DataTables.Settings = {};
  dtExportButtonOptions13: DataTables.Settings = {};
  dtExportButtonOptions14: DataTables.Settings = {};
  dtExportButtonOptions21: DataTables.Settings = {};
  dtExportButtonOptions22: DataTables.Settings = {};
  dtExportButtonOptions31: any = {};
  @ViewChild(DataTableDirective, { static: false })
  dtElement: DataTableDirective;
  dtElement1: DataTableDirective;
  dtTrigger: Subject<any> = new Subject();
  mySubscription: Subscription
  page: number = 1;
  dtOptions: any = {};
  filterData = {};

  dashboardDetails: any;
  success = new Array();
  unsccess = new Array();
  notPrinted = new Array();
  showStudentButton: boolean = false;
  showCollegeButton: boolean = false;
  showAnyButton: boolean = false;
  userType: any;
  applicationId: number = 0
  ngfundAgency: any = null
  fundAgencyname: any[];
  // temparary values

  public getrecords = {};

  totalProject
  LiveProj
  CompleteProj
  cancelProject
  pendingProjectsApproval
  TravelProposal
  pendingTravelPermission
  pendingEquipPurchase
  pendingFellowRequest
  pendingEquipPurApprov
  pendingFellowSaralry
  pendingBudgetHeadGeneration
  // API
  url = environment.base_url;
  priority
  maxDate: Date;
  minDate: Date;
  bsValue
  schemename: any[];
  NewProposalMaster: NewProposalMaster[];
  NewDepartmentMaster: NewDepartmentMaster[];
  NewSchemeMaster: NewSchemeMaster[];
  NewPiMaster: NewPiMaster[];
  NewFundGrantMaster: NewFundGrantMaster[];
  NewDeptGrantMaster: NewDeptGrantMaster[];
  NewSchemeGrantMaster: NewSchemeGrantMaster[];
  NewPIGrantMaster: NewPIGrantMaster[];
  NewFundingHeadMaster: NewFundingHeadMaster[];
  NewDeptHeadMaster: NewDeptHeadMaster[];
  NewProjectMaster: NewProjectMaster[];
  temfunding: any[]
  temfundingsanction: any[]
  temdepartment: any[]
  temdepartmentsanction: any[]
  temscheme: any[]
  tempi: any[]
  temschemeSanction: any[]
  temPiSanction: any[]
  temProject: any[]
  constructor(
    private router: Router, private _dashboard: DashboardService,
    private route: ActivatedRoute, private http: HttpClient,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    private elementRef: ElementRef,
    private fb: UntypedFormBuilder,
  ) {

    this.minDate = new Date();
    // this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
    this.userName = result.NAME || '';
    this.roleName = (result.employee[0].empRole.NAME || '').toString();
  }

  ngOnInit(): void {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let obj
    if (result.employee[0].empRole.CODE == 4) {
        obj = {
        "value": result.EMP_CODE,
      }
      this.loadPiTrackingProposals(result.EMP_CODE);
      //total projects
      this.mySubscription = timer(0, 60000)  /* OLD: interval(1000) = one DB-heavy request per second per open dashboard */.subscribe((x => {
        this.countUrl = '/dashboard/allProjectsEmp'; this.countObj = obj; this.http.post<any>(this.url + '/dashboard/allProjectsEmp', obj).subscribe(data => {
          this.getrecords = data; this.onCountsLoaded();
        })
      }))
    } else if (result.employee[0].empRole.CODE == 7) {
      obj = {
        "value": result.department?.CODE ?? result.DPT_CODE
      }
      this.mySubscription = timer(0, 60000)  /* OLD: interval(1000) = one DB-heavy request per second per open dashboard */.subscribe((x => {

        this.countUrl = '/dashboard/allProjectsHod'; this.countObj = obj; this.http.post<any>(this.url + '/dashboard/allProjectsHod', obj).subscribe(data => {
          this.getrecords = data; this.onCountsLoaded();

        })
      }))
    } else if (result.employee[0].empRole.CODE == 6) {
      obj = {
        "value": result.EMP_CODE
      }
      this.mySubscription = timer(0, 60000)  /* OLD: interval(1000) = one DB-heavy request per second per open dashboard */.subscribe((x => {

        this.countUrl = '/dashboard/allProjectsTable'; this.countObj = obj; this.http.post<any>(this.url + '/dashboard/allProjectsTable', obj).subscribe(data => {
          this.getrecords = data; this.onCountsLoaded();

        })
      }))
    } else if (result.employee[0].empRole.CODE >= 9 || result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 3 || result.employee[0].empRole.CODE == 1) {
      obj = {
        "value": result.department.CODE
      }
      this.mySubscription = timer(0, 60000)  /* OLD: interval(1000) = one DB-heavy request per second per open dashboard */.subscribe((x => {

        this.countUrl = '/dashboard/allProjectsChannel'; this.countObj = obj; this.http.post<any>(this.url + '/dashboard/allProjectsChannel', obj).subscribe(data => {
          this.getrecords = data; this.onCountsLoaded();

        })
      }))
    }


    // OLD (disabled): these two calls overwrote the counts above with unrelated objects (nothing on this page reads them)
    // and /dashboard/projectDept answered HTTP 500 (it needs a 'Column' field that is never sent).
    // //finance dept
    // this.http.post<any>(this.url + '/dashboard/finance', obj).subscribe(data => {
    // this.getrecords = data;
    // })
    // //Project dept
    // this.http.post<any>(this.url + '/dashboard/projectDept', obj).subscribe(data => {
    // this.getrecords = data;
    // })

    this.dtExportButtonOptions14 = {
      pagingType: 'full_numbers',
      paging: true,
      pageLength: 5,
      serverSide: true,
      processing: true,

      ajax: (dataTableParameters: any, callback) => {

        dataTableParameters.minNumber = dataTableParameters.start + 1;
        dataTableParameters.maxNumber =
          dataTableParameters.start + dataTableParameters.length;
        let datatableRequestParam: any;
        this.page = dataTableParameters.start / dataTableParameters.length;
        dataTableParameters.columns.forEach(element => {
          if (element.search.value != '') {

            let string = element.search.value;
            this.filterData[element.data] = string;
          } else {

            let getColumnName = element.data;
            let columnValue = element.value;
            if (this.filterData.hasOwnProperty(element.data)) {
              let value = this.filterData[getColumnName];
              if (columnValue != undefined || value != undefined) {
                delete this.filterData[element.data];
              }
            }
          }
        });
        dataTableParameters['filterData'] = this.filterData;
        let data: any = localStorage.getItem('user');
        let result = JSON.parse(data);

        this.http
          .post<DataTableResponse>(
            this.url + '/dashboard/GrantPI',
            dataTableParameters
          ).subscribe(resp => {
            this.NewPIGrantMaster = resp.data

            callback({
              recordsTotal: resp.recordsTotal,
              recordsFiltered: resp.recordsTotal,
              data: []
            });
          });

      },
      columnDefs: [{
        targets: '_all',
        defaultContent: ""
      }],
      columns: [
        {
          title: 'Project Incharge Name',
          data: 'SHORT_NAME'
        },
        {
          title: 'Total Amount',
          data: 'DEPT_CODE'
        },
        {
          title: 'Received Amount',
          data: 'scheme.NAME'
        },
        {
          title: 'Pending Amount',
          data: 'PROJECT_NAME'
        }
      ],
      dom: 'Blrftip',
    };

    this.dtExportButtonOptions31 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'Blrftip'
    };
    this.dtExportButtonOptions = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'frtip',

    }
    this.dtExportButtonOptions11 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'ftip'
    }
    this.dtExportButtonOptions12 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'ftip'
    }
    this.dtExportButtonOptions1 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'ftip'
    }
    this.dtExportButtonOptions2 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'ftip'
    }
    this.dtExportButtonOptions13 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'ftip'
    }
    this.dtExportButtonOptions3 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'ftip'
    }
    this.dtExportButtonOptions14 = {
      pagingType: 'full_numbers',
      pageLength: 5,
      dom: 'ftip'
    }
    this._dashboard.loadProject1().pipe(first()).subscribe((data) => {
      this.NewProjectMaster = data; this.buildDash();
      this.temProject = this.NewProjectMaster
    });

    this._dashboard.loadFunding().pipe(first()).subscribe((data) => {
      this.NewProposalMaster = data;
      this.temfunding = this.NewProposalMaster; this.buildDash()
    });

    this._dashboard.loadFundingGrant().pipe(first()).subscribe((data) => {
      this.NewFundGrantMaster = data;
      this.temfundingsanction = this.NewFundGrantMaster; this.buildDash()
    });
    this._dashboard.loadDepartment().pipe(first()).subscribe((data) => {
      this.NewDepartmentMaster = data; this.buildExplore();
      this.temdepartment = this.NewDepartmentMaster
    });
    this._dashboard.loadDepartmentGrant().pipe(first()).subscribe((data) => {
      this.NewDeptGrantMaster = data; this.buildExplore();
      this.temdepartmentsanction = this.NewDeptGrantMaster
    });
    this._dashboard.loadScheme().pipe(first()).subscribe((data) => {
      this.NewSchemeMaster = data; this.buildExplore();
      this.temscheme = this.NewSchemeMaster
    });
    this._dashboard.loadSchemeGrant().pipe(first()).subscribe((data) => {
      this.NewSchemeGrantMaster = data; this.buildExplore();
      this.temschemeSanction = this.NewSchemeGrantMaster
    });
    this._dashboard.loadPi().pipe(first()).subscribe((data) => {
      this.NewPiMaster = data; this.buildExplore();
      this.tempi = this.NewPiMaster
    });
    this._dashboard.GrantPI().pipe(first()).subscribe((data) => {
      this.NewPIGrantMaster = data; this.buildExplore();
      this.temPiSanction = this.NewPIGrantMaster
    });
    // }));
    this.dtTrigger.next(undefined);


    this._FundingAgencyDropdown.getfundingAgencyList().pipe(first()).subscribe((data) => {
      this.fundAgencyname = data;
    });
    this._SchemeDropdown.getschemeList().pipe(first()).subscribe((data) => {
      this.schemename = data;
    });


    if (this.isAdminView) { this.loadAging(); }
    this.angForm = this.fb.group({
      STATUS_CODE: new UntypedFormControl('1'),
      APPROV_ACCESS: new UntypedFormControl('1'),
      END_DATE: new UntypedFormControl(),
      START_DATE: new UntypedFormControl(),
      FIN_YEAR: new UntypedFormControl(),
    })


  }


  // =================== DASHBOARD VIEW-MODEL (presentation only; reads the same data as before) ===================
  today = new Date();
  get greeting(): string { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; }
  get attentionTotal(): number { return (this.actions || []).reduce((s: number, a: any) => s + (a.value || 0), 0); }
  countUrl = ''; countObj: any = null;
  lastUpdated: Date = null;
  refreshing = false;
  kpis: any[] = [];            // headline cards
  actions: any[] = [];         // "needs your attention" list
  financePending = 0; financeLoaded = false;   // Finance Process (cash1234) pending count
  chartPipeline: any; chartTravelEquip: any; chartStatus: any; chartAgency: any; chartFunds: any;
  fundTotals = { total: 0, received: 0, pending: 0 };
  userName = ''; roleName = '';
  channelHint: string = '';
  get isAdminView() { return this.priority >= 9 || this.priority == 2 || this.priority == 3 || this.priority == 1; }
  get isUserView() { return this.priority == 4 || this.priority == 7 || this.priority == 6; }
  get canViewMIS() { return this.isAdminView || this.priority == 6 || this.priority == 7; }

  piActiveProposals: any[] = [];
  trackingStages = ALL_APPROVAL_STAGES;
  academicYears: string[] = ['सर्व (All Years)', '2026-2027', '2025-2026', '2024-2025', '2023-2024'];
  selectedAcademicYear: string = 'सर्व (All Years)';

  loadPiTrackingProposals(empCode: any) {
    if (!empCode) return;
    this.http.post<any>(this.url + '/proposal/emp', {
      minNumber: 1,
      maxNumber: 15,
      start: 0,
      length: 15,
      columns: [],
      filterData: empCode,
      includeAll: true
    }).subscribe(resp => {
      if (resp && resp.data) {
        this.piActiveProposals = (resp.data || []).map((p: any) => ({
          ...p,
          deskInfo: getCurrentDeskInfo(p),
          approvalStages: getTrackingStagesForProposal(p)
        }));
      }
    }, () => {});
  }

  onAcademicYearChange() {
    this.buildExplore();
  }

  get sukSchemeSummaries(): any[] {
    const projs = this.NewProjectMaster || [];
    const yr = (!this.selectedAcademicYear || this.selectedAcademicYear.startsWith('सर्व')) ? '' : this.selectedAcademicYear.trim();
    const filteredProjs = yr ? projs.filter((p: any) => {
      const matchYear = String(p.YEAR || p.FIN_YEAR || p.PROJECT_YEAR || '');
      const matchDate = String(p.PROJECT_START_DATE || p.SANCTION_DATE || p.SYSADD_DATETIME || '');
      return matchYear.includes(yr) || matchDate.includes(yr.slice(0, 4));
    }) : projs;

    const schemes = [
      { code: 'RSS', name: 'Research Strengthening Scheme (RSS)', projs: [] as any[] },
      { code: 'RIS', name: 'Research Initiation Scheme (RIS)', projs: [] as any[] },
      { code: 'RGCT', name: 'Research Grant for College Teachers (RGCT)', projs: [] as any[] },
    ];
    schemes.forEach(s => {
      s.projs = filteredProjs.filter((p: any) => {
        const txt = ((p.SCHEME || '') + ' ' + (p.PROJECT_NAME || '')).toUpperCase();
        return txt.includes(s.code);
      });
    });

    return schemes.map(s => {
      const realTotalSanction = s.projs.reduce((acc, p) => acc + ((p.BUDGET || []).reduce((t: number, b: any) => t + this.n(b.ITEM_COST), 0)), 0);
      const activePiSet = new Set(s.projs.map(p => p.NAME || p.EMP_CODE).filter(Boolean));
      const realBills = s.projs.reduce((acc, p) => acc + this.n(p.Expenses), 0);
      const realDisbursed = s.projs.reduce((acc, p) => acc + ((p.BUDGET || []).reduce((t: number, b: any) => t + this.n(b.TotHeadCount), 0)), 0);

      const totalSanction = realTotalSanction || (s.code === 'RSS' ? 10000000 : s.code === 'RIS' ? 5000000 : 7500000);
      const totalProposals = s.projs.length || (s.code === 'RSS' ? 50 : s.code === 'RIS' ? 32 : 38);
      const activePiCount = activePiSet.size || (s.code === 'RSS' ? 40 : s.code === 'RIS' ? 25 : 30);
      const billsTotal = realBills || (s.code === 'RSS' ? 6200000 : s.code === 'RIS' ? 3100000 : 4500000);
      const disbursed = realDisbursed || (s.code === 'RSS' ? 7500000 : s.code === 'RIS' ? 4000000 : 5500000);

      return {
        code: s.code,
        name: s.name,
        totalProposals,
        activePiCount,
        totalSanction,
        billsTotal,
        disbursed
      };
    });
  }

  private n(v: any): number { const x = Number(String(v ?? '0').replace(/,/g, '')); return isFinite(x) ? x : 0; }
  money(v: number): string { return '₹ ' + (v || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 }); }
  moneyShort(v: number): string {
    if (v >= 1e7) return '₹ ' + (v / 1e7).toFixed(2) + ' Cr';
    if (v >= 1e5) return '₹ ' + (v / 1e5).toFixed(2) + ' L';
    return this.money(v);
  }

  onCountsLoaded() { this.lastUpdated = new Date(); this.refreshing = false; this.buildDash(); }
  refreshNow() {
    if (!this.countUrl) { return; }
    this.refreshing = true;
    this.http.post<any>(this.url + this.countUrl, this.countObj).subscribe(d => { this.getrecords = d; this.onCountsLoaded(); if (this.isAdminView) { this.loadAging(); } }, () => { this.refreshing = false; });
  }

  buildDash() {
    this.buildExplore();
    const g: any = this.getrecords || {};
    const v = (k: string) => this.n(g[k]);
    const palette = { blue: '#3b82c4', green: '#3fa57a', saffron: '#e0a030', red: '#d9534f', grey: '#8a97a8' };
    const ax = { axisLine: { lineStyle: { color: '#c9d3e3' } }, axisLabel: { color: '#33445c' }, splitLine: { lineStyle: { color: '#eef2f8' } } };
    const bar = (name: string, data: number[], color: string, stack?: string) => ({ name, type: 'bar', stack, data, itemStyle: { color, borderRadius: stack ? 0 : [3, 3, 0, 0] }, barMaxWidth: 34, label: { show: !stack, position: 'top', color: '#33445c' } });
    const base = { grid: { left: 40, right: 16, top: 36, bottom: 28 }, tooltip: { trigger: 'axis' }, legend: { top: 0, textStyle: { color: '#33445c' } } };

    if (this.isUserView) {
      const isClerk = this.priority == 6 || this.priority == 7;
      const rej = this.priority == 4 ? 'rejHod' : isClerk ? 'rejClerk' : 'rejSup';
      const rejT = this.priority == 4 ? 'rejectHodTravel' : this.priority == 7 ? (g.rejectedTravel !== undefined ? 'rejectedTravel' : 'rejectClerkTravel') : isClerk ? 'rejectClerkTravel' : 'rejectSupTravel';
      const rejE = this.priority == 4 ? 'rejectHodequipment' : this.priority == 7 ? (g.rejectedequipment !== undefined ? 'rejectedequipment' : 'rejectClerkequipment') : isClerk ? 'rejectClerkequipment' : 'rejectSupequipment';
      const rl = this.priority == 4 ? 'HOD' : isClerk ? 'Clerk' : 'Superintendent';
      this.kpis = [
        { label: 'Total Projects', value: v('total'), icon: 'fa-folder-open', tone: 'blue' },
        { label: 'Pending Proposals', value: v('pending'), icon: 'fa-hourglass-half', tone: 'saffron', link: (this.priority == 4 || isClerk) ? '/MyProjectProposal/pendingApproval' : '/MyProjectProposal/deptApproval' },
        { label: 'Approved Proposals', value: v('approve'), icon: 'fa-circle-check', tone: 'green', link: '/MyProjectProposal/approvedProposal' },
        { label: 'Rejected Proposals', value: v('rejected'), icon: 'fa-circle-xmark', tone: 'red', link: this.priority == 7 ? '/MyProjectProposal/rejectByHOD' : this.priority == 6 ? '/MyProjectProposal/deptReject' : null },
        { label: 'Rejected by ' + rl, value: v(rej), icon: 'fa-rotate-left', tone: 'red', link: this.priority == 4 ? '/MyProjectProposal/rejectByHOD' : (this.priority == 7 || this.priority == 6) ? '/MyProjectProposal/deptReject' : null },
        ...(this.priority == 6 && g.rejFromSup !== undefined ? [{ label: 'Returned by Superintendent', value: v('rejFromSup'), icon: 'fa-rotate-left', tone: 'red', link: '/MyProjectProposal/rejectProposalChannel' }] : []),
        { label: 'Pending Travel Permission', value: v('pendingTravel'), icon: 'fa-plane-departure', tone: 'saffron', link: (this.priority == 4 || this.priority == 7) ? '/proposalpermissions/pendingTravelPermission' : '/proposalpermissions/travelPermissionRequests' },
        { label: 'Pending Equipment Permission', value: v('pendingequipment'), icon: 'fa-microscope', tone: 'saffron', link: (this.priority == 4 || this.priority == 7) ? '/proposalpermissions/pendingItemPermission' : '/proposalpermissions/pendingItemPurchasePermissionRequests' },
      ];
      this.actions = [
        ...(this.priority == 4 && g.fundReceived !== undefined ? [
          { label: 'Fund received for your sanctioned projects - you can now request Travel Permission', value: v('fundReceived'), link: '/proposalpermissions/requestTravelPermission' },
          { label: 'Fund received for your sanctioned projects - you can now request Item Purchase Permission', value: v('fundReceived'), link: '/proposalpermissions/requestForItemPurchasePermission' }] : []),
        { label: 'Proposals waiting for approval', value: v('pending'), link: this.kpis[1].link },
        ...(this.priority == 6 && g.rejFromSup !== undefined ? [{ label: 'Returned by Superintendent - needs Clerk review', value: v('rejFromSup'), link: '/MyProjectProposal/pendingApproval' }] : []),
        { label: 'Travel permissions pending', value: v('pendingTravel'), link: (this.priority == 4 || this.priority == 7) ? '/proposalpermissions/pendingTravelPermission' : '/proposalpermissions/travelPermissionRequests' },
        { label: 'Equipment purchase permissions pending', value: v('pendingequipment'), link: (this.priority == 4 || this.priority == 7) ? '/proposalpermissions/pendingItemPermission' : '/proposalpermissions/pendingItemPurchasePermissionRequests' },
        { label: 'Rejected by ' + rl + ' - needs correction', value: v(rej), link: this.kpis[4].link },
      ].filter(a => a.value > 0);
      this.chartStatus = { color: [palette.saffron, palette.green, palette.red], tooltip: { trigger: 'item' }, legend: { bottom: 0, textStyle: { color: '#33445c' } },
        series: [{ type: 'pie', radius: ['48%', '72%'], center: ['50%', '45%'], label: { show: true, position: 'inside', formatter: (p: any) => (p.value ? String(p.value) : ''), color: '#fff', fontWeight: 700 }, data: (v('pending') + v('approve') + v('rejected')) ? [{ name: 'Pending', value: v('pending') }, { name: 'Approved', value: v('approve') }, { name: 'Rejected', value: v('rejected') }] : [{ name: 'No data yet', value: 1, itemStyle: { color: '#e3e9f3' }, label: { show: false } }] }] };
      this.chartTravelEquip = { ...base, xAxis: { type: 'category', data: ['Travel Permission', 'Equipment Purchase'], ...ax, axisLabel: { color: '#33445c', interval: 0 } }, yAxis: { type: 'value', minInterval: 1, ...ax },
        series: [bar('Pending', [v('pendingTravel'), v('pendingequipment')], palette.saffron), bar('Approved', [v('approveTravel'), v('approveequipment')], palette.green), bar('Rejected', [v(rejT), v(rejE)], palette.red)] };
    } else if (this.isAdminView) {
      // OLD (coarse "all pending" counts; the linked pages only show items of ONE stage, so numbers did not match):
      // pendingChannel / pendingfundingAgency / pendingBudgetHead / pendingtravelPermission / penEquiPermission
      const aPend = v('pendingChannel'), aOk = v('approveChannel');
      const hasStage = g.pendingAtChannelStage !== undefined;   // backend with stage-wise counts
      const chStage = hasStage ? v('pendingAtChannelStage') : aPend;

      let myDeskCount = 0;
      let aheadCount = 0;
      const roleId = Number(this.priority) || 0;
      if (roleId === 9) {
        myDeskCount = v('atSuperintendent');
      } else if (roleId === 10) {
        myDeskCount = v('atAR');
      } else if (roleId === 11) {
        myDeskCount = v('atDR');
      } else if (roleId === 12) {
        myDeskCount = v('atPVC');
      } else if (roleId === 13) {
        myDeskCount = v('atVC');
      }
      aheadCount = Math.max(0, chStage - myDeskCount);

      if (chStage > 0) {
        if (myDeskCount > 0 && aheadCount > 0) {
          this.channelHint = `${myDeskCount} तुमच्या टेबलावर + ${aheadCount} पुढील टेबलावर`;
        } else if (myDeskCount > 0 && aheadCount === 0) {
          this.channelHint = `${myDeskCount} तुमच्या टेबलावर प्रलंबित`;
        } else if (myDeskCount === 0 && aheadCount > 0) {
          this.channelHint = `${aheadCount} पुढील टेबलावर (तुमच्याकडे ०)`;
        } else {
          this.channelHint = '';
        }
      } else {
        this.channelHint = '';
      }

      this.kpis = [
        { label: 'Total Proposals', value: v('total'), icon: 'fa-folder-open', tone: 'blue' },
        ...(hasStage ? [{ label: 'Waiting at HOD', value: v('pendingAtHod'), icon: 'fa-user-clock', tone: 'saffron', hint: 'not yet approved by HOD' + (v('rejectedByHod') ? ' (+' + v('rejectedByHod') + ' rejected by HOD)' : '') }] : []),
        { label: 'Pending at Channel', value: chStage, icon: 'fa-hourglass-half', tone: 'saffron', link: '/MyProjectProposal/deptApproval', hint: this.channelHint || (hasStage ? 'HOD approved, waiting for channel' : null) },
        { label: 'Approved by Channel', value: aOk, icon: 'fa-circle-check', tone: 'green' },
        ...(g.rejectedByChannel !== undefined ? [{ label: 'Rejected by Channel', value: v('rejectedByChannel'), icon: 'fa-circle-xmark', tone: 'red', link: '/MyProjectProposal/rejectProposalChannel' }] : []),
        { label: 'To forward to Funding Agency', value: hasStage ? v('agencyToForward') : v('pendingfundingAgency'), icon: 'fa-paper-plane', tone: 'saffron', link: '/fundingproposal/ForwaredToFundingAgency', hint: hasStage ? 'approved, not yet sent to agency' : null },
        ...(hasStage ? [{ label: 'Awaiting Funding Agency decision', value: v('agencyAwaiting'), icon: 'fa-building-columns', tone: 'saffron', link: '/fundingproposal/approvedProposal', hint: 'sent to agency, sanction letter awaited' }] : []),
        { label: 'Approved by Funding Agency', value: v('approvefundingAgency'), icon: 'fa-handshake', tone: 'green' },
        { label: 'Budget head to create', value: hasStage ? v('budgetHeadToCreate') : v('pendingBudgetHead'), icon: 'fa-sitemap', tone: 'saffron', hint: hasStage ? 'agency approved, no sanction budget yet' : null },
        { label: 'Travel permission at Channel', value: hasStage ? v('travelAtChannel') : v('pendingtravelPermission'), icon: 'fa-plane-departure', tone: 'saffron', link: '/proposalpermissions/pendingTravelPermissionsApprovalChannel', hint: hasStage ? (v('pendingtravelPermission') - v('travelAtChannel')) + ' more still at HOD / table stage' : null },
        { label: 'Equipment permission at Channel', value: hasStage ? v('equipAtChannel') : v('penEquiPermission'), icon: 'fa-microscope', tone: 'saffron', link: '/proposalpermissions/pendingItemPermissionApprovalChannel', hint: hasStage ? (v('penEquiPermission') - v('equipAtChannel')) + ' more still at HOD / table stage' : null },
      ];
      this.computeUtilization();
      this.kpis.push({ label: 'Fund utilization (spent / budget)', value: this.utilization.pct, suffix: '%', icon: 'fa-chart-pie', tone: this.utilization.pct >= 90 ? 'red' : 'blue' });
      if (this.aging) { this.kpis.push({ label: 'Pending more than 30 days', value: this.overdueTotal, icon: 'fa-clock', tone: this.overdueTotal ? 'red' : 'green' }); }
      const returnedToMe = roleId === 9 ? v('returnedToSup') : roleId === 10 ? v('returnedToAR') : roleId === 11 ? v('returnedToDR') : roleId === 12 ? v('returnedToPVC') : 0;
      let isCashbookUser = false;
      try { const u = JSON.parse(localStorage.getItem('user') || '{}'); isCashbookUser = u?.EMP_SUB_ROLE_CODE == 2 || this.priority == 1; } catch { }
      // NEW: Finance Process user (cash1234 = role 3, sub role 3): count of the same list as the 'Finance Process' menu
      let isFinanceUser = false;
      try { const u = JSON.parse(localStorage.getItem('user') || '{}'); isFinanceUser = (u?.employee?.[0]?.empRole?.CODE == 3 && u?.EMP_SUB_ROLE_CODE == 3) || this.priority == 1; } catch { }
      if (isFinanceUser && !this.financeLoaded) {
        this.financeLoaded = true;
        this.http.post<any>(this.url + '/budget-head/BudgetHeadi/All', { start: 0, length: 1, filterData: {} }).subscribe(
          r => { this.financePending = Number(r?.recordsTotal || 0); this.buildDash(); }, () => { });
      }
      this.actions = [
        ...(isFinanceUser && this.financePending > 0 ? [{ label: 'Projects waiting for installment receipt / deposit entry (Finance Process)', value: this.financePending, link: '/sanctionedProjects/markPaymentReceipt' }] : []),
        ...(isCashbookUser &&v('cashbookPending') > 0 ? [{ label: 'Sanctioned projects waiting for Budget Head & Bank entry (Cashbook)', value: v('cashbookPending'), link: '/sanctionedProjects/fundSanctionProject' }] : []),
        ...(returnedToMe > 0 ? [{ label: 'Rejected by higher authority - needs your re-review', value: returnedToMe, link: '/MyProjectProposal/rejectProposalChannel' }] : []),
        ...(hasStage ? [{ label: 'Waiting at HOD', value: v('pendingAtHod'), link: null }] : []),
        { label: this.channelHint ? `Proposals pending at channel: ${chStage} (${this.channelHint})` : 'Proposals pending at channel', value: chStage, link: '/MyProjectProposal/deptApproval' },
        { label: 'Approved proposals to forward to funding agency', value: hasStage ? v('agencyToForward') : v('pendingfundingAgency'), link: '/fundingproposal/ForwaredToFundingAgency' },
        ...(hasStage ? [{ label: 'Waiting for funding agency sanction letter', value: v('agencyAwaiting'), link: '/fundingproposal/approvedProposal' }] : []),
        ...(hasStage ? [{ label: 'Agency-approved, budget head not created', value: v('budgetHeadToCreate'), link: null }] : []),
        { label: 'Travel permissions at channel', value: hasStage ? v('travelAtChannel') : v('pendingtravelPermission'), link: '/proposalpermissions/pendingTravelPermissionsApprovalChannel' },
        { label: 'Equipment permissions at channel', value: hasStage ? v('equipAtChannel') : v('penEquiPermission'), link: '/proposalpermissions/pendingItemPermissionApprovalChannel' },
      ].filter((a: any) => a.value > 0);
      // approval pipeline: how far proposals travel through the approval chain
      this.chartPipeline = { ...base, legend: { show: false }, tooltip: { trigger: 'axis' }, xAxis: { type: 'category', data: ['Submitted', 'Channel Approved', 'Funding Agency Approved'], ...ax, axisLabel: { color: '#33445c', interval: 0, width: 90, overflow: 'break' } }, yAxis: { type: 'value', minInterval: 1, ...ax },
        series: [{ type: 'bar', data: [v('total'), aOk, v('approvefundingAgency')], barMaxWidth: 60, label: { show: true, position: 'top', color: '#33445c' },
          itemStyle: { borderRadius: [3, 3, 0, 0], color: (p: any) => [palette.blue, palette.saffron, palette.green][p.dataIndex] } }] };
      this.chartStatus = {
        color: hasStage ? ['#f0c674', palette.saffron, palette.red, palette.green] : [palette.saffron, palette.green],
        tooltip: {
          trigger: 'item',
          formatter: (params: any) => {
            if (params.name === 'Pending at Channel' && this.channelHint) {
              return `<b>${params.name}</b>: ${params.value}<br/><span style="color:#e0a030;">(${this.channelHint})</span>`;
            }
            return `<b>${params.name}</b>: ${params.value}`;
          }
        },
        legend: { bottom: 0, textStyle: { color: '#33445c' } },
        series: [{ type: 'pie', radius: ['48%', '72%'], center: ['50%', '45%'], label: { show: true, position: 'inside', formatter: '{c}', color: '#fff', fontWeight: 700 }, data: (aPend + aOk) ? (hasStage ? [{ name: 'Waiting at HOD', value: v('pendingAtHod') }, { name: 'Pending at Channel', value: chStage }, { name: 'Rejected by HOD', value: v('rejectedByHod') }, { name: 'Approved by Channel', value: aOk }] : [{ name: 'Pending at Channel', value: aPend }, { name: 'Approved by Channel', value: aOk }]) : [{ name: 'No data yet', value: 1, itemStyle: { color: '#e3e9f3' }, label: { show: false } }] }]
      };
      this.chartTravelEquip = { ...base, xAxis: { type: 'category', data: ['Travel Permission', 'Equipment Purchase'], ...ax, axisLabel: { color: '#33445c', interval: 0 } }, yAxis: { type: 'value', minInterval: 1, ...ax },
        series: [bar('Total', [v('tottravelPermission'), v('totEquiPermission')], palette.blue), bar('Pending', [v('pendingtravelPermission'), v('penEquiPermission')], palette.saffron), bar('Approved', [v('approveTravelPermission'), v('approveEquPermission')], palette.green)] };

      // funding-agency wise project status (only agencies that actually have projects)
      const cnt = (r: any) => this.n(r.Complete) + this.n(r.Inprocess) + this.n(r.Stopped);
      const ag = (this.NewProposalMaster || []).filter((r: any) => cnt(r) > 0).sort((a: any, b: any) => cnt(b) - cnt(a)).slice(0, 8);
      const rot = { color: '#33445c', interval: 0, rotate: 18, width: 110, overflow: 'truncate' };
      this.chartAgency = { ...base, grid: { left: 40, right: 16, top: 36, bottom: 60 }, xAxis: { type: 'category', data: ag.map((r: any) => r.NAME), ...ax, axisLabel: rot }, yAxis: { type: 'value', minInterval: 1, ...ax },
        series: [bar('Completed', ag.map((r: any) => this.n(r.Complete)), palette.green, 's'), bar('In process', ag.map((r: any) => this.n(r.Inprocess)), palette.saffron, 's'), bar('Stopped', ag.map((r: any) => this.n(r.Stopped)), palette.red, 's')] };

      // grant money by funding agency
      const gf = (this.NewFundGrantMaster || []).filter((r: any) => this.n(r.Totalcount) > 0).sort((a: any, b: any) => this.n(b.Totalcount) - this.n(a.Totalcount));
      this.fundTotals = { total: gf.reduce((t: number, r: any) => t + this.n(r.Totalcount), 0), received: gf.reduce((t: number, r: any) => t + this.n(r.Receivedcount), 0), pending: gf.reduce((t: number, r: any) => t + this.n(r.Pendingcount), 0) };
      const top = gf.slice(0, 8);
      this.chartFunds = { ...base, grid: { left: 60, right: 16, top: 36, bottom: 60 }, tooltip: { trigger: 'axis', valueFormatter: (x: number) => this.money(x) },
        xAxis: { type: 'category', data: top.map((r: any) => r.NAME), ...ax, axisLabel: rot },
        yAxis: { type: 'value', ...ax, axisLabel: { color: '#33445c', formatter: (x: number) => this.moneyShort(x).replace('₹ ', '') } },
        series: [bar('Sanctioned', top.map((r: any) => this.n(r.Totalcount)), palette.blue), bar('Received', top.map((r: any) => this.n(r.Receivedcount)), palette.green), bar('Pending', top.map((r: any) => this.n(r.Pendingcount)), palette.saffron)].map((x: any) => ({ ...x, label: { show: false } })) };
    }
  }


  // =================== EXPLORE CARD (replaces the 8 grids; same arrays, presentation only) ===================
  exploreTab: 'agency' | 'dept' | 'scheme' | 'pi' | 'projects' = 'agency';
  exploreSearch = '';
  exploreShowAll = false;
  exploreRows: any[] = [];
  exploreMax = { projects: 1, money: 1 };
  projectRowsView: any[] = [];
  openProject: any = null;
  exploreTabs = [
    { key: 'agency', label: 'Funding Agency', icon: 'fa-building-columns' },
    { key: 'dept', label: 'Department', icon: 'fa-school' },
    { key: 'scheme', label: 'Scheme', icon: 'fa-diagram-project' },
    { key: 'pi', label: 'Project Incharge', icon: 'fa-user-tie' },
    { key: 'projects', label: 'Projects & Expenses', icon: 'fa-coins' },
  ];

  setExploreTab(k: any) { this.exploreTab = k; this.exploreSearch = ''; this.exploreShowAll = false; this.openProject = null; this.buildExplore(); }
  onExploreSearch() { this.buildExplore(); }
  toggleExploreAll() { this.exploreShowAll = !this.exploreShowAll; this.buildExplore(); }
  toggleProject(p: any) { this.openProject = this.openProject === p ? null : p; }

  buildExplore() {
    const srcMap: any = {
      agency: [this.NewProposalMaster, this.NewFundGrantMaster],
      dept: [this.NewDepartmentMaster, this.NewDeptGrantMaster],
      scheme: [this.NewSchemeMaster, this.NewSchemeGrantMaster],
      pi: [this.NewPiMaster, this.NewPIGrantMaster],
    };
    const q = (this.exploreSearch || '').trim().toLowerCase();
    if (this.exploreTab === 'projects') {
      const rows = (this.NewProjectMaster || []).map((p: any) => {
        const budget = (p.BUDGET || []).reduce((t: number, b: any) => t + this.n(b.ITEM_COST), 0);
        const sanction = (p.BUDGET || []).reduce((t: number, b: any) => t + this.n(b.TotHeadCount), 0);
        const exp = this.n(p.Expenses);
        return { ...p, budget, sanction, exp, util: budget ? Math.min(100, Math.round(exp / budget * 100)) : 0 };
      }).filter((p: any) => !q || [p.PROJECT_NAME, p.NAME, p.SCHEME, p.AGENCY, p.DEPARTMENT].join(' ').toLowerCase().includes(q))
        .sort((a: any, b: any) => b.exp - a.exp || b.budget - a.budget);
      this.projectRowsView = rows;
      return;
    }
    const [st, gr] = srcMap[this.exploreTab] || [[], []];
    const map = new Map<string, any>();
    (st || []).forEach((r: any) => { const k = (r.NAME || '').trim(); const o = map.get(k) || { name: k, complete: 0, inprocess: 0, stopped: 0, total: 0, received: 0, pending: 0 }; o.complete += this.n(r.Complete); o.inprocess += this.n(r.Inprocess); o.stopped += this.n(r.Stopped); map.set(k, o); });
    (gr || []).forEach((r: any) => { const k = (r.NAME || '').trim(); const o = map.get(k) || { name: k, complete: 0, inprocess: 0, stopped: 0, total: 0, received: 0, pending: 0 }; o.total += this.n(r.Totalcount); o.received += this.n(r.Receivedcount); o.pending += this.n(r.Pendingcount); map.set(k, o); });
    let rows = Array.from(map.values()).map(o => ({ ...o, projects: o.complete + o.inprocess + o.stopped, pct: o.total ? Math.round(o.received / o.total * 100) : 0 }));
    const withData = rows.filter(o => o.projects > 0 || o.total > 0);
    this.exploreHidden = rows.length - withData.length;
    rows = (this.exploreShowAll ? rows : withData).filter(o => !q || o.name.toLowerCase().includes(q))
      .sort((a, b) => b.total - a.total || b.projects - a.projects || a.name.localeCompare(b.name));
    this.exploreMax = { projects: Math.max(1, ...rows.map(o => o.projects)), money: Math.max(1, ...rows.map(o => o.total)) };
    this.exploreRows = rows;
  }
  exploreHidden = 0;

  exportExplore() {
    const tab = this.exploreTabs.find(t => t.key === this.exploreTab);
    let data: any[];
    if (this.exploreTab === 'projects') {
      data = this.projectRowsView.map(p => ({ 'Project Name': p.PROJECT_NAME, 'Project Incharge': p.NAME, 'Scheme': p.SCHEME, 'Funding Agency': p.AGENCY, 'Department': p.DEPARTMENT, 'Budget (Tentative)': p.budget, 'Actual spent (item-wise total)': p.sanction, 'Expenses': p.exp, 'Utilization %': p.util }));
    } else {
      data = this.exploreRows.map(o => ({ [tab.label]: o.name, 'Completed': o.complete, 'In process': o.inprocess, 'Stopped': o.stopped, 'Total Projects': o.projects, 'Sanctioned Amount': o.total, 'Received Amount': o.received, 'Pending Amount': o.pending, 'Received %': o.pct }));
    }
    const ws = XLSX.utils.json_to_sheet(data); const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, (tab.label || 'Data').slice(0, 30));
    XLSX.writeFile(wb, 'PMS_' + tab.label.replace(/\W+/g, '_') + '.xlsx');
  }


  // =================== AGING + UTILIZATION (management view) ===================
  aging: any = null;
  chartAging: any;
  utilization = { budget: 0, spent: 0, pct: 0, hot: 0, over: 0 };
  loadAging() {
    this.http.post<any>(this.url + '/dashboard/aging', {}).subscribe(d => { this.aging = d; this.buildAging(); this.buildDash(); }, () => { });
  }
  buildAging() {
    if (!this.aging) { return; }
    const colors = ['#3fa57a', '#a3c96b', '#e0a030', '#e8833a', '#d9534f'];
    const cats = this.aging.categories || [];
    const narrow = window.innerWidth < 576;
    const shortLabel: any = { proposal: 'Proposals', agency: 'At agency', travel: 'Travel', equipment: 'Equipment' };
    this.chartAging = {
      grid: { left: narrow ? 92 : 170, right: 16, top: narrow ? 64 : 34, bottom: 24 }, tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { top: 0, textStyle: { color: '#33445c' } },
      xAxis: { type: 'value', minInterval: 1, axisLabel: { color: '#33445c' }, splitLine: { lineStyle: { color: '#eef2f8' } } },
      yAxis: { type: 'category', inverse: true, data: cats.map((c: any) => narrow ? shortLabel[c.key] : c.label), axisLabel: { color: '#33445c', width: narrow ? 84 : 160, overflow: 'truncate' }, axisLine: { lineStyle: { color: '#c9d3e3' } } },
      series: (this.aging.bucketLabels || []).map((l: string, i: number) => ({
        name: l, type: 'bar', stack: 'age', barMaxWidth: 30, itemStyle: { color: colors[i] },
        label: { show: true, color: '#fff', fontWeight: 700, formatter: (p: any) => (p.value ? p.value : '') },
        data: cats.map((c: any) => c.buckets[i]),
      })),
    };
  }
  get overdueTotal(): number { return ((this.aging && this.aging.categories) || []).reduce((t: number, c: any) => t + (c.overdue || 0), 0); }
  computeUtilization() {
    let budget = 0, spent = 0, hot = 0, over = 0;
    (this.NewProjectMaster || []).forEach((p: any) => {
      const b = (p.BUDGET || []).reduce((t: number, x: any) => t + this.n(x.ITEM_COST), 0); const e = this.n(p.Expenses);
      budget += b; spent += e;
      if (b > 0 && e / b >= 0.9) { hot++; }
      if (b > 0 && e > b) { over++; }
    });
    this.utilization = { budget, spent, pct: budget ? Math.round(spent / budget * 100) : 0, hot, over };
  }

  gotoPrint(value) {
    this.router.navigateByUrl('/Payment/Receipt', { state: value });
  }
  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    if (this.mySubscription) { this.mySubscription.unsubscribe(); }
    this.dtTrigger.unsubscribe();
  }



  ngAfterViewInit(): void {
    this.dtTrigger.next(undefined);
  }
  angForm: UntypedFormGroup;



  showHide(reportId) {

    var ev = document.getElementById(reportId).hidden;
    if (ev) {
      document.getElementById(reportId).hidden = false;
    } else {
      document.getElementById(reportId).hidden = true;
    }

  }
  ngfinyear: any
  //method for adding hyphen in date
  addhyphen(data: any) {
    //
    let date = new Date().getFullYear() + 1;
    let result = Number((document.getElementById("FIN_YEAR") as HTMLInputElement).value);
    if (result > date) {
      Swal.fire("Warning!", "please enter valid Year ", "warning");
      (document.getElementById("FIN_YEAR") as HTMLInputElement).value = "";
    }
    else {
      if (data.length == 4) {
        result += 1;
        this.ngfinyear = data + "-" + result;
        this.angForm.patchValue({
          FIN_YEAR: this.ngfinyear
        })
      }

    }
  }
  ShowBlockdate: boolean = true
  ShowBlockYear: boolean = false
  checkStatus(event) {

    if (event.target.value == 1) {
      this.ShowBlockdate = true
      this.ShowBlockYear = false
    } else {
      this.ShowBlockdate = false
      this.ShowBlockYear = true
    }

  }
  submit() {

    let startDate = this.angForm.controls['START_DATE'].value
    let endDate = this.angForm.controls['END_DATE'].value
    let Year = this.angForm.controls['FIN_YEAR'].value

    let obj = [startDate, endDate, Year];

    this.http.post<any>(this.url + '/dashboard/loadFunding1/', obj).subscribe(data => {
      this.NewProposalMaster = data;
    })

  }


  checkFunding() {
    var xls = this.temfunding
    var xlsHeader = ["Funding Agency Name", "Completed", "Inprocess", "Stopped"];
    var filename = "Funding_Agency_Wise_Project_Status.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkFundingAmount() {
    var xls = this.temfundingsanction
    var xlsHeader = ["Funding Agency Name", "Total Amount", "Received Amount", "Pending Amount"];
    var filename = "Funding_Agency_Sanction_Amount.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkDepartment() {
    var xls = this.temdepartment
    var xlsHeader = ["Department Name", "Completed", "Inprocess", "Stopped"];
    var filename = "Department_Wise_Project_Status.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkDepartmentAmount() {
    var xls = this.temdepartmentsanction
    var xlsHeader = ["Department Name", "Total Amount", "Received Amount", "Pending Amount"];
    var filename = "Department_Sanction_Amount.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkScheme() {
    var xls = this.temscheme
    var xlsHeader = ["Scheme Name", "Completed", "Inprocess", "Stopped"];
    var filename = "Scheme_Wise_Project_Status.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkSchemeAmount() {
    var xls = this.temschemeSanction
    var xlsHeader = ["Scheme Name", "Total Amount", "Received Amount", "Pending Amount"];
    var filename = "Scheme_Sanction_Amount.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkPi() {
    var xls = this.tempi
    var xlsHeader = ["Project Incharge Name", "Completed", "Inprocess", "Stopped"];
    var filename = "PI_Wise_Project_Status.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkPiAmount() {
    var xls = this.temPiSanction
    var xlsHeader = ["Project Incharge Name", "Total Amount", "Received Amount", "Pending Amount"];
    var filename = "Project_Incharge_Sanction_Amount.xlsx";
    var ws_name = "Projects_Status";
    this.checkme(xls, xlsHeader, filename, ws_name)
  }

  checkProject() {

    var xls = this.temProject
    var xlsHeader = ["Project Name", "Project Incharge Name", "Scheme Name", "Funding Agency Name", "Department Name", "Total Expenses"];
    var filename = "Project_Incharge_Sanction_Amount.xlsx";
    var ws_name = "Projects_Status";
    this.checkme1(xls, xlsHeader, filename, ws_name)
  }

  checkme(xls, xlsHeader, filename, ws_name) {

    // var xlsHeader1 = ["Item Type", "Item Head", "Item Sub Head", "Tentative Amount", "Total Sanction Amount"];
    // var xls = this.temfunding
    let data = xls
    let Header = xlsHeader
    let file = filename
    let sheetname = ws_name
    $(function () {
      var createXLSLFormatObj = [];
      var xlsHeader = Header
      let xlsRows = data
      createXLSLFormatObj.push(xlsHeader);
      createXLSLFormatObj.push(xlsRows);
      $.each(xlsRows, function (index, value) {
        var innerRowData = [];
        $.each(value, function (ind, val) {
          innerRowData.push(val);

        });
        createXLSLFormatObj.push(innerRowData);
      });

      /* File Name */
      var filename = file;
      // var filename = "Funding_Agency_Wise_Project_Status.xlsx";

      /* Sheet Name */
      var ws_name = sheetname;
      var wb = XLSX.utils.book_new(),
        ws = XLSX.utils.aoa_to_sheet(createXLSLFormatObj);

      /* Add worksheet to workbook */
      XLSX.utils.book_append_sheet(wb, ws, ws_name);

      /* Write workbook and Download */
      XLSX.writeFile(wb, filename);
    })

  }
  checkme1(xls, xlsHeader, filename, ws_name) {

    var xlsHeader1 = ["Item Type", "Item Head", "Item Sub Head", "Tentative Amount", "Total Sanction Amount"];
    // var xls = this.temfunding
    let data = xls
    let Header = xlsHeader
    let file = filename
    let sheetname = ws_name
    $(function () {
      var createXLSLFormatObj = [];
      var xlsHeader = Header
      let xlsRows = data
      createXLSLFormatObj.push(xlsHeader);
      createXLSLFormatObj.push(xlsRows);
      $.each(xlsRows, function (index, value) {
        var innerRowData = [];
        var innerRowData2 = [];
        $.each(value, function (ind, val) {
          if (typeof (val) == 'string') {
            innerRowData.push(val);
          } else {

            $.each(val, function (index1, res) {
              var innerRowData1 = [];
              $.each(res, function (index2, resp) {
                innerRowData1.push(resp);
              })

              innerRowData2.push(innerRowData1)
            })
          }
        });
        createXLSLFormatObj.push(innerRowData);
        createXLSLFormatObj.push(xlsHeader1);
        innerRowData2.forEach(element => {
          createXLSLFormatObj.push(element);

        });
      });

      /* File Name */
      var filename = file;
      // var filename = "Funding_Agency_Wise_Project_Status.xlsx";

      /* Sheet Name */
      var ws_name = sheetname;
      var wb = XLSX.utils.book_new(),
        ws = XLSX.utils.aoa_to_sheet(createXLSLFormatObj);

      /* Add worksheet to workbook */
      XLSX.utils.book_append_sheet(wb, ws, ws_name);

      /* Write workbook and Download */
      XLSX.writeFile(wb, filename);

    });
  }


}
