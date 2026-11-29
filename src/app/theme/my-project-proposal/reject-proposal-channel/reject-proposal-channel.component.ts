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
  selector: 'app-reject-proposal-channel',
  templateUrl: './reject-proposal-channel.component.html',
  styleUrls: ['./reject-proposal-channel.component.scss']
})
export class RejectProposalChannelComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "TRAN_NO" },
    { title: "Name", data: "channel.SHORT_NAME", render: data => (data.channel?.SHORT_NAME) },
    { title: "Department", data: "channel.department.NAME", render: data => (data.channel?.department?.NAME) },
    { title: "Scheme Name", data: "channel.scheme.NAME", render: data => (data.channel?.scheme?.NAME) },
    { title: "Project Title", data: "channel.PROJECT_NAME", render: data => (data.channel?.PROJECT_NAME) },
    { title: "Funding Agency", data: "channel.funAjency.NAME", render: data => (data.channel?.funAjency?.NAME) },
    { title: "Rejected By", data: "EMP_ROLE_NAME", render: data => (data.EMP_ROLE_NAME ? data.EMP_ROLE_NAME : '-') },
    { title: "Remarks", data: "CHANN_COMMENT", render: data => (data.CHANN_COMMENT ? data.CHANN_COMMENT : '-') },
    { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 0 ?'Inprocess' : data.STATUS_CODE == 1 ?
                                                    'Approved' : data.STATUS_CODE == 2 ? 'Cancel': '-') }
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
  constructor(private http: HttpClient, public router: Router,) { }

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

        if (result.employee[0].empRole.CODE == 4) {
          dataTableParameters['filterData'] = result.EMP_CODE;
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/channelRejectEMP',
              dataTableParameters
            ).subscribe(resp => {
              this.NewProposal = [];
              if (resp && resp.data && resp.data.length !== 0) {
                resp.data.forEach(element => {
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
          if (result.employee[0].empRole.CODE == 6) {
            dataTableParameters['TableCode'] = result.EMP_CODE;
          } else {
            dataTableParameters['TableCode'] = null;
          }
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/channelReject',
              dataTableParameters
            ).subscribe(resp => {
              this.NewProposal = [];
              if (resp && resp.data && resp.data.length !== 0) {
                resp.data.forEach(element => {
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
          title: 'Name',
          data: 'channel.SHORT_NAME'
        },
        {
          title: 'Department',
          data: 'channel.department.NAME'
        },
        {
          title: 'Scheme Name',
          data: 'channel.scheme.NAME'
        },
        {
          title: 'Project Title',
          data: 'channel.PROJECT_NAME'
        },
        {
          title: 'Funding Agency',
          data: 'channel.funAjency.NAME'
        },
        {
          title: 'Rejected By',
          data: 'EMP_ROLE_NAME'
        },
        {
          title: 'Remarks',
          data: 'CHANN_COMMENT'
        },
        {
          title: 'Status',
          data: 'STATUS_CODE'
        },
      ],
      dom: 'Blrtip',
    };
  }

  viewClickHandler(data): void {
    // this.router.navigate(['/fundingproposal/approved']);
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);


    this.router.navigateByUrl("/fundingproposal/approved/" + data.TRAN_NO);

    // if (result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 2) {

    //   this._newProposal.getFormData(data.TRAN_NO).subscribe(data => {
    //     if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
    //       Swal.fire("Info!", "This Data Already Approve For Channel Allocation !", "info");

    //     } else {

    //     }


    //   })

    // }

    // this.getPendingData(data)
  }
}
