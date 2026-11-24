import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DataTableDirective } from 'angular-datatables';
import { Subject, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { MarkPaymentService } from '../mark-payment/mark-payment.service';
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
  selector: 'app-mark-payment-receipt',
  templateUrl: './mark-payment-receipt.component.html',
  styleUrls: ['./mark-payment-receipt.component.scss']
})
export class MarkPaymentReceiptComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "budgetTran.TRAN_NO" },
    { title: " Name", data: "budgetTran.SHORT_NAME" },
    { title: "Department", data: "budgetTran.department.NAME" },
    { title: "Funding Agency", data: "budgetTran.funAjency.NAME" },
    { title: "Scheme name", data: "budgetTran.scheme.NAME" },
    { title: "Project Title", data: "budgetTran.PROJECT_NAME" },
    { title: "Proposed Amount", data: "budgetTran.TRAN_AMOUNT", align: "right" },
    { title: "Duration", data: "budgetTran.PROJECT_PERIOD", align: "right" },
    { title: "Channel Allocation Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.budgetTran.CHANNEL_APPROVAL_ALLOCATION == 0 ?'Inprocess' :
                                                    data.budgetTran.CHANNEL_APPROVAL_ALLOCATION == 1 ? 'Approved' :
                                                    data.budgetTran.CHANNEL_APPROVAL_ALLOCATION == 2 ? 'Cancel': '-') },
    { title: "Status", data: "STATUS_CODE", render: data => (data.budgetTran.STATUS_CODE == 0 ?'Inprocess' :
                                                    data.budgetTran.STATUS_CODE == 1 ? 'Approved' :
                                                    data.budgetTran.STATUS_CODE == 2 ? 'Cancel': '-') }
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
  constructor(private http: HttpClient, public router: Router,
    private _MarkPaymentService: MarkPaymentService,
  ) { }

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


          dataTableParameters['filterData'] = result.EMP_CODE

          this.http
            .post<DataTableResponse>(
              this.url + '/sanction-approval/statusZero/EMP',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {

                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.viewbtn = false
                    this.editbtn = true
                    this.NewProposal.push(element);
                  } else {
                    this.viewbtn = true
                    this.editbtn = false
                    this.NewProposal.push(element);
                  }
                })
                this.NewProposalMaster = this.NewProposal
              } else {
                this.NewProposalMaster = resp.data
              }
              // this.NewProposalMaster = resp.data;
              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else if ((result.employee[0].empRole.CODE == 3 && result.EMP_SUB_ROLE_CODE == 3) || result.employee[0].empRole.CODE == 1) {
          this.http
            .post<DataTableResponse>(
              this.url + '/budget-head/BudgetHeadi/All',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.viewbtn = true
                    this.editbtn = true
                    this.NewProposalMaster = resp.data;
                  } else {
                    this.viewbtn = true
                    this.editbtn = false
                    this.NewProposalMaster = resp.data;
                  }
                })
              } else {
                this.NewProposalMaster = resp.data;
              }
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else {
          this.http
            .post<DataTableResponse>(
              this.url + '/budget-head/BudgetHeadi/All',
              dataTableParameters
            ).subscribe(resp => {

              this.NewProposalMaster = [];

              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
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
          title: ' Name',
          data: 'SHORT_NAME'
        },
        {
          title: 'Department',
          data: 'DEPT_CODE'
        },
        {
          title: 'Funding Agency',
          data: 'funAjency.NAME'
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
          title: 'Proposed Amount',
          data: 'TRAN_AMOUNT'
        },
        {
          title: 'Duration',
          data: 'PROJECT_PERIOD'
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

  viewClickHandler(TRAN_NO): void {
    // this.router.navigate(['/fundingproposal/approved']);
    let data1: any = localStorage.getItem('user');
    // let result = JSON.parse(data1);

    // if (result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 2) {

    // this._MarkPaymentService.getpayment(TRAN_NO).subscribe(data => {
    // if (data.length != 0) {

    //   Swal.fire("Info!", "This Project Receipt Already Uploaded !", "info");

    // } else {
    this.router.navigateByUrl("/sanctionedProjects/markPayment/" + TRAN_NO);
    // }


    // })

    // }

    // this.getPendingData(data)
  }
}
