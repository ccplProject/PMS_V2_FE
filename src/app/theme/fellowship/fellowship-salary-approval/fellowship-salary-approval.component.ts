import { ViewChild, Component, OnInit } from '@angular/core';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Subject, Subscription } from 'rxjs';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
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
  selector: 'app-fellowship-salary-approval',
  templateUrl: './fellowship-salary-approval.component.html',
  styleUrls: ['./fellowship-salary-approval.component.scss']
})
export class FellowshipSalaryApprovalComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 130 },
    { title: "Fellow Id", data: "fellowTran.TRAN_NO" },
    { title: " Name", data: "fellowTran.SHORT_NAME" },
    { title: "Department", data: "fellowTran.department.NAME" },
    { title: "Scheme name", data: "fellowTran.scheme.NAME" },
    { title: "Project Title", data: "fellowTran.PROJECT_NAME" },
    { title: "Funding Agency", data: "fellowTran.funAjency.NAME" },
    { title: "Department Status", data: "IS_APPROVED_FINANCE", render: data => (data.fellowID.IS_APPROVED_FINANCE == 0 ?'Inprocess' :
                                                    data.fellowID.IS_APPROVED_FINANCE == 1 ? 'Approved' :
                                                    data.fellowID.IS_APPROVED_FINANCE == 2 ? 'Cancel': '-') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).NewProposalMaster || [];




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


  viewbtn: boolean = true
  editbtn: boolean = true
  constructor(
    private http: HttpClient, public router: Router,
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


        this.http
          .post<DataTableResponse>(
            this.url + '/fellow/payment',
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
          title: 'Action'
        },
        {
          title: 'Fellow Id',
          data: 'fellowTran.TRAN_NO'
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
          title: 'Department Status',
          data: 'IS_APPROVED_FINANCE'
        }
      ],
      dom: 'Blrtip',
    };
  }


  getPendingData(data) {

    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    this.router.navigateByUrl("/fellowship/requestFirstSalary/" + data.CODE);

  }

  viewClickHandler(data): void {
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);



    this.router.navigateByUrl("/fellowship/FirstPaymentForm/" + data.CODE);

  }
}
