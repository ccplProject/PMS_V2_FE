import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { FormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { ActivatedRoute, Router } from '@angular/router';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';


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
@Component({
  selector: 'app-approved-proposal',
  templateUrl: './approved-proposal.component.html',
  styleUrls: ['./approved-proposal.component.scss']
})
export class ApprovedProposalComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "TRAN_NO" },
    { title: "Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Funding Agency", data: "funAjency.NAME" },
    { title: "Cost", data: "TRAN_AMOUNT" },
    { title: "Duration", data: "PROJECT_PERIOD" },
    { title: "Channel Allocation Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.CHANNEL_APPROVAL_ALLOCATION == 0 ?'Inprocess' :
                                                    data.CHANNEL_APPROVAL_ALLOCATION == 1 ? 'Approved' :
                                                    data.CHANNEL_APPROVAL_ALLOCATION == 2 ? 'Cancel': '-') },
    { title: "Funding Agency Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.FUNDING_AGENCY_STATUS == 0 ?'Inprocess' :
                                                    data.FUNDING_AGENCY_STATUS == 1 ? 'Approved' :
                                                    data.FUNDING_AGENCY_STATUS == 2 ? 'Cancel': '-') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).NewProposalMaster || [];
  @ViewChild(PmsGridComponent) pmsGrid: PmsGridComponent;


  page: number = 1;
  NewProposalMaster: NewProposalMaster[];
  filterData = {};
  url = environment.base_url;
  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  newbtnShow: boolean = false;
  //variable to get Id to update
  updateID: number = 0;
  selectedDuration: number;
  selectdurationno = [
    { id: 1, name: "1" },
    { id: 2, name: "2" },
    { id: 3, name: "3" },
    { id: 4, name: "4" },
    { id: 5, name: "5" },

  ];
  NewProposal = []
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  constructor(
    private http: HttpClient,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public router: Router,
  ) { }

  ngOnInit(): void {
    // datatable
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
              this.url + '/proposal/alloChannelEMP',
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

        } else if (result.employee[0].empRole.CODE == 7) {
          dataTableParameters['filterData'] = result.department.CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadPendingHodApprove',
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

              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else if (result.employee[0].empRole.CODE == 6) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadtabledataApprove',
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

              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }
        else {
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/alloChannel',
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
          title: 'Name',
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
          title: 'Cost',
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
          title: 'Funding Agency Status',
          data: 'CHANNEL_APPROVAL_ALLOCATION'
        },
      ],
      dom: 'Blrtip',
    };

    this.runTimer();

  };
  runTimer() {
    const timer = setInterval(() => {
      this.timeLeft -= 1;
      if (this.timeLeft === 0) {
        clearInterval(timer);
      }
    }, 1000);
  }
  /**
* @viewform function for edit button clicked
*/

  viewform(info: any): void {
    this.router.navigate(['/MyProjectProposal/newProposal']);

  }



  viewClickHandler(TRAN_NO) {

    this.router.navigateByUrl("/fundingproposal/approved/" + TRAN_NO);

  }

}
