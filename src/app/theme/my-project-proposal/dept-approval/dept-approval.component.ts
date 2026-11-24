import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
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

interface DeptApproveMaster {
  CODE: number,
  NAME: string
}

@Component({
  selector: 'app-dept-approval',
  templateUrl: './dept-approval.component.html',
  styleUrls: ['./dept-approval.component.scss']
})
export class DeptApprovalComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "TRAN_NO", width: 130 },
    { title: "Name", data: "SHORT_NAME", width: 220 },
    { title: "Department", data: "department.NAME" },
    { title: " Funding Agency", data: "funAjency.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Proposed Amount", data: "TRAN_AMOUNT" },
    { title: "Duration", data: "PROJECT_PERIOD" },
    { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 0 ?'Inprocess' : data.STATUS_CODE == 1 ?
                                                    'Approved' : data.STATUS_CODE == 2 ? 'Cancel': '-') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).DeptApproveMaster || [];


  dtExportButtonOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject();
  mySubscription: Subscription
  page: number = 1;
  url = environment.base_url;
  DeptApproveMaster: DeptApproveMaster[]
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtOptions: DataTables.Settings = {};
  //filter variable
  filterData = {};
  NewProposal = []
  constructor(private http: HttpClient,
    public router: Router,) { }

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

        });
        let data: any = localStorage.getItem('user');
        let result = JSON.parse(data);

        console.log("result", result)

        if (result.employee[0].empRole.CODE == 4) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/departmentApproveEMP',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {

                    this.NewProposal.push(element);
                  } else {
                    this.NewProposal.push(element);
                  }
                })
                this.DeptApproveMaster = this.NewProposal
              } else {
                this.DeptApproveMaster = resp.data
              }
              this.DeptApproveMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });

        } else {
          dataTableParameters['filterData'] = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
          dataTableParameters['filterData1'] =
            this.http
              .post<DataTableResponse>(
                this.url + '/proposal/departmentApprove',
                dataTableParameters
              ).subscribe(resp => {

                if (resp.data.length != 0) {

                  //---------------------- For SUPERIDENT----------------------
                  if (result['employee'][0]['EmpRoleID'] == 9) {
                    console.log("Data ->>", resp.data)
                    this.DeptApproveMaster = (resp.data.filter((o) => (o['channel'].length == 0)))
                    resp.recordsTotal = this.DeptApproveMaster.length
                  }

                  else if (result['employee'][0]['EmpRoleID'] == 10) {
                    console.log("Data ->>", resp.data)
                    // this.DeptApproveMaster = (resp.data.filter((o) => (o.channel[o.channel.length - 1].Priority == (result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID - 1))))
                    // this.DeptApproveMaster = resp.data
                    //----------------logic written by vinayak -------
                    this.DeptApproveMaster = resp.data.filter(
                      (o) =>
                        o.channel.some(
                          (x) => x.Priority == 9 && x.STATUS_CODE == 1
                        ) &&
                        !o.channel.some(
                          (x) => x.Priority > 9
                        )
                    );
                    resp.recordsTotal = this.DeptApproveMaster.length
                  } else if (result['employee'][0]['EmpRoleID'] == 11) {
                    this.DeptApproveMaster = resp.data.filter(
                      (o) =>
                        o.channel.some(
                          (x) => x.Priority == 10 && x.STATUS_CODE == 1
                        ) &&
                        !o.channel.some(
                          (x) => x.Priority > 10
                        )
                    );
                    resp.recordsTotal = this.DeptApproveMaster.length
                  } else if (result['employee'][0]['EmpRoleID'] == 12) {

                    this.DeptApproveMaster = resp.data.filter(
                      (o) =>
                        o.channel.some(
                          (x) => x.Priority == 11 && x.STATUS_CODE == 1
                        ) &&
                        !o.channel.some(
                          (x) => x.Priority > 11
                        )
                    );
                    resp.recordsTotal = this.DeptApproveMaster.length

                    console.log("vinayak", this.DeptApproveMaster)
                    resp.recordsTotal = this.DeptApproveMaster.length
                  } else if (result['employee'][0]['EmpRoleID'] == 13) {
                    // this.DeptApproveMaster = (resp.data.filter((o) => (o.channel[o.channel.length - 1].Priority == (result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID - 1))))
                    // this.DeptApproveMaster = resp.data
                    this.DeptApproveMaster = resp.data.filter(
                      (o) =>
                        o.channel.some(
                          (x) => x.Priority == 12 && x.STATUS_CODE == 1
                        ) &&
                        !o.channel.some(
                          (x) => x.Priority > 12
                        )
                    );
                    resp.recordsTotal = this.DeptApproveMaster.length
                  }



                  // } else if (result['employee'][0]['EmpRoleID'] == 10) {
                  //   this.DeptApproveMaster = (resp.data.filter((o) => (o.channel[o.channel.length - 1].Priority == (result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID - 1))))
                  //   resp.recordsTotal = this.DeptApproveMaster.length
                  // } else if (result['employee'][0]['EmpRoleID'] == 11) {
                  //   this.DeptApproveMaster = (resp.data.filter((o) => (o.channel[o.channel.length - 1].Priority == (result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID - 1))))
                  //   resp.recordsTotal = this.DeptApproveMaster.length
                  // } else if (result['employee'][0]['EmpRoleID'] == 12) {
                  //   this.DeptApproveMaster = (resp.data.filter((o) => (o.channel[o.channel.length - 1].Priority == (result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID - 1))))
                  //   resp.recordsTotal = this.DeptApproveMaster.length
                  // } else if (result['employee'][0]['EmpRoleID'] == 13) {
                  //   this.DeptApproveMaster = (resp.data.filter((o) => (o.channel[o.channel.length - 1].Priority == (result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID - 1))))
                  //   resp.recordsTotal = this.DeptApproveMaster.length
                  // }
                  // })
                } else {
                  this.DeptApproveMaster = resp.data;
                  console.log("DeptApproveMaster", this.DeptApproveMaster);
                  resp.recordsTotal = this.DeptApproveMaster.length
                }

                callback({
                  recordsTotal: resp.recordsTotal,
                  recordsFiltered: resp.recordsTotal,
                  data: []
                });
              });
        }

      },

      columns: [
        {
          title: 'Action',

        },
        {
          title: 'Project Number',
          data: 'TRAN_NO'

        },
        {
          title: 'Name     ',
          data: 'SHORT_NAME',

        },
        {
          title: 'Department',
          data: 'DEPT_CODE'
        },
        {
          title: ' Funding Agency',
          data: 'funAjency.NAME'
        },
        {
          title: 'Scheme name',
          data: 'scheme.NAME'
        },
        {
          title: 'Project Title',
          data: 'PROJECT_NAME',
          width: '250px'
        },
        {
          title: 'Proposed Amount',
          data: 'TRAN_AMOUNT'
        },
        {
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
        {
          title: 'Status',
          data: 'STATUS_CODE'
        },
      ],
      dom: 'Blrtip',
    };

  }

  viewClickHandler(TRAN_NO) {
    this.router.navigateByUrl("/fundingproposal/approved/" + TRAN_NO);
  }

}
