import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DataTableDirective } from 'angular-datatables';
import { Subject, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

// For fetching values from backend
interface NewProposalMaster {
  CODE: number,
  NAME: string
}
@Component({
  selector: 'app-rejected-by-hod',
  templateUrl: './rejected-by-hod.component.html',
  styleUrls: ['./rejected-by-hod.component.scss']
})
export class RejectedByHodComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "TRAN_NO" },
    { title: " Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Funding Agency", data: "funAjency.NAME" },
    { title: "HOD Status", data: "HOD_APPROVAL", render: data => (data.HOD_APPROVAL == 0 ?'Inprocess' : data.HOD_APPROVAL == 1 ? 'Approved' :
                          data.HOD_APPROVAL == 2 ? 'Cancel': '-') },
    { title: "Channel Allocation Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.CHANNEL_APPROVAL_ALLOCATION == 0 ?'Inprocess' : data.CHANNEL_APPROVAL_ALLOCATION ==
                          1 ? 'Approved' : data.CHANNEL_APPROVAL_ALLOCATION == 2 ? 'Cancel': '-') },
    { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 0 ?'Inprocess' : data.STATUS_CODE == 1 ? 'Approved' :
                          data.STATUS_CODE == 2 ? 'Cancel': '-') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).NewProposalMaster || [];


  @ViewChild('triggerhide') myDiv: ElementRef<HTMLElement>;

  dtExportButtonOptions: any = {};
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtTrigger: Subject<any> = new Subject();
  mySubscription: Subscription
  page: number = 1;
  //filter variable
  filterData = {};
  url = environment.base_url;
  // Store data from backend
  NewProposalMaster: NewProposalMaster[];
  NewProposal = []
  savingData: any;
  ProposalData: any;
  editClickHandler
  viewbtn: boolean = true
  editbtn: boolean = true
  currentEmpCode: any = null
  currentRoleCode: any = null
  constructor(private http: HttpClient, public router: Router,) { }

  canEditRow(row: any): boolean {
    return row && this.currentEmpCode != null && Number(row.EMP_CODE) === Number(this.currentEmpCode);
  }

  canViewRow(): boolean {
    return this.currentRoleCode == 1 || this.currentRoleCode == 2 || this.currentRoleCode == 7;
  }

  ngOnInit(): void {

    this.dtExportButtonOptions = {
      pagingType: 'full_numbers',
      paging: true,
      pageLength: 10,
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
        this.currentEmpCode = result?.EMP_CODE ?? null;
        this.currentRoleCode = result?.employee?.[0]?.empRole?.CODE ?? null;

        if (result.employee[0].empRole.CODE == 4) {
          dataTableParameters['filterData'] = result.EMP_CODE;
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/hodReject',
              dataTableParameters
            ).subscribe(resp => {
              this.NewProposal = [];
              if (resp && resp.data && resp.data.length !== 0) {
                resp.data.forEach(element => {
                  this.editbtn = true;
                  this.NewProposal.push(element);
                });
                this.NewProposalMaster = this.NewProposal;
              } else {
                this.NewProposalMaster = [];
              }
              callback({
                recordsTotal: resp ? resp.recordsTotal : 0,
                recordsFiltered: resp ? resp.recordsTotal : 0,
                data: []
              });
            });

        } else {
          dataTableParameters['DeptCode'] = result.employee[0].empRole.CODE == 7
            ? (result.DPT_CODE || (result.department ? (result.department.CODE || result.department) : null))
            : null;
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadrejecthod',
              dataTableParameters
            ).subscribe(resp => {
              this.NewProposal = [];
              if (resp && resp.data && resp.data.length !== 0) {
                resp.data.forEach(element => {
                  this.viewbtn = true;
                  this.editbtn = (element.EMP_CODE === result.EMP_CODE);
                  this.NewProposal.push(element);
                });
                this.NewProposalMaster = this.NewProposal;
              } else {
                this.NewProposalMaster = [];
              }
              callback({
                recordsTotal: resp ? resp.recordsTotal : 0,
                recordsFiltered: resp ? resp.recordsTotal : 0,
                data: []
              });
            });
        }
        // this.http
        //   .post<DataTableResponse>(
        //     this.url + '/proposal/channelReject',
        //     dataTableParameters
        //   ).subscribe(resp => {
        //     this.NewProposalMaster = resp.data
        //     callback({
        //       recordsTotal: resp.recordsTotal,
        //       recordsFiltered: resp.recordsTotal,
        //       data: []
        //     });
        //   });
      },
      columnDefs: [{
        targets: '_all',
        defaultContent: ""
      }],
      columns: [
        {
          title: 'Action'
        },
        {
          title: 'Project Number',  
          data: 'TRAN_NO'
        },
        {
          title: ' Name',
          data: 'SHORT_NAME'
        },
        {
          title: 'Department',
          data: 'DEPT_CODE'
        },
        {
          title: 'Scheme name',
          data: 'scheme.NAME'
        },
        {
          title: 'Project Title',
          data: 'PROJECT_NAME'
        },
        {
          title: 'Funding Agency',
          data: 'funAjency.NAME'
        },
        {
          title: 'HOD Status',
          data: 'HOD_APPROVAL'
        },
        {
          title: 'Channel Allocation Status',
          data: 'CHANNEL_APPROVAL_ALLOCATION'
        },
        {
          title: 'Status',
          data: 'STATUS_CODE'
        },
      ],
      dom: 'Blrtip',
    };
  }




  getPendingData(data) {

    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);

    // this.router.navigateByUrl("/MyProjectProposal/newProposal", { state: obj });
    this.router.navigateByUrl("/MyProjectProposal/newProposal/" + data.TRAN_NO);

  }

  public getData(value): void {
    let el: HTMLElement = this.myDiv.nativeElement;
    el.click();
    this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.ajax.reload()
    });
  }

  viewClickHandler(data): void {
     // this.router.navigate(['/fundingproposal/approved']);
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);

    if (result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 7) {

      this.router.navigateByUrl("/fundingproposal/approved/" + data.TRAN_NO);

    }

  }

}
