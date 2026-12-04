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
  selector: 'app-travel-expense-approval-accounts',
  templateUrl: './travel-expense-approval-accounts.component.html',
  styleUrls: ['./travel-expense-approval-accounts.component.scss']
})
export class TravelExpenseApprovalAccountsComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Travel No", data: "travelNameTran.TRAN_NO" },
    { title: " Name", data: "travelNameTran.SHORT_NAME" },
    { title: "Department", data: "travelNameTran.department.NAME" },
    { title: "Scheme name", data: "travelNameTran.scheme.NAME" },
    { title: "Project Title", data: "travelNameTran.PROJECT_NAME" },
    { title: " Funding Agency", data: "travelNameTran.funAjency.NAME" },
    // NEW: two travel requests of one project looked like the same row twice; the plan name tells them apart
    { title: "Travel Plan", data: "TRAVEL_PLAN_NAME" },
    { title: "Cost", data: "travelNameTran.TRAN_AMOUNT" },
    { title: "Duration", data: "travelNameTran.PROJECT_PERIOD" },
    { title: "Project Year", data: "PROJECT_YEAR", render: data => ((data?.PROJECT_YEAR ?? data?.travelNameTran?.PROJECT_YEAR) == 1 || data == 1 ? 'First' : 'Second') },   // NEW: the year of THIS travel request (it showed the project's current year for every row)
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
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/travel/statusOne/EMP',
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
                this.NewProposalMaster = this.NewProposal
              } else {
                this.NewProposalMaster = resp.data
              }
              this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });

        } else if (result.employee[0].empRole.CODE == 3) {
          this.http
            .post<DataTableResponse>(
              this.url + '/travel/statusCodeOneDataasfinance',
              dataTableParameters
            ).subscribe(resp => {
               if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.NewProposalMaster = resp.data;
                  } else {
                    this.NewProposalMaster = resp.data;
                  }
                })
              } else {
                this.NewProposalMaster = resp.data;
              }

              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }
        else if (result.employee[0].empRole.CODE == 7) {
          dataTableParameters['filterData'] = result.department.CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/travel/statusOneas',
              dataTableParameters
            ).subscribe(resp => {
               if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.NewProposalMaster = resp.data;
                  } else {
                    this.NewProposalMaster = resp.data;
                  }
                })
              } else {
                this.NewProposalMaster = resp.data;
              }

              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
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
          title: 'Travel No',
          data: 'travelNameTran.TRAN_NO'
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
          title: ' Funding Agency',
          data: 'funAjency.NAME'
        },
        {
          title: 'Cost',
          data: 'TRAN_AMOUNT'
        },
        {
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
         {
          title: 'Project Year',
          data: 'PROJECT_YEAR'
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

     console.log("data" , data)
    this.router.navigateByUrl("/proposalpermissions/approvedTravelPermission/" + data.CODE);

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
