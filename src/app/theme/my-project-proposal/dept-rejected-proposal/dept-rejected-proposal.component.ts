import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
// Creating and maintaining form fields with validation 
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert

// // Service File For Handling CRUD Operation
import { PendingApprovalService } from '../pending-approval/pending-approval.service'
import { ActivatedRoute, Router } from '@angular/router';

// for Ag grid
import { ColDef } from 'ag-grid-community';

// Used to Call API
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { NewProposalComponent } from '../new-proposal/new-proposal.component';
import { DataTableDirective } from 'angular-datatables';
import { interval, Subject, Subscription } from 'rxjs';
import { data } from 'jquery';
import { NewProposalService } from '../new-proposal/new-proposal.service';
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
interface userdefination { }

@Component({
  selector: 'app-dept-rejected-proposal',
  templateUrl: './dept-rejected-proposal.component.html',
  styleUrls: ['./dept-rejected-proposal.component.scss']
})
export class DeptRejectedProposalComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project No.", data: "TRAN_NO" },
    { title: " Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Funding Agency", data: "funAjency.NAME" },
    { title: "Channel Allocation Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.CHANNEL_APPROVAL_ALLOCATION == 0 ?'Inprocess' : data.CHANNEL_APPROVAL_ALLOCATION == 1 ? 'Approved' : data.CHANNEL_APPROVAL_ALLOCATION == 2 ? 'Cancel': '-') },
    { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 0 ?'Inprocess' : data.STATUS_CODE == 1 ? 'Approved' : data.STATUS_CODE == 2 ? 'Cancel': '-') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).NewProposalMaster || [];



  // new-proposal component
  @ViewChild(NewProposalComponent) child: NewProposalComponent;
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
    private _newProposal: NewProposalService,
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
          dataTableParameters['filterData'] = result.EMP_CODE;
          dataTableParameters['DeptCode'] = result.DPT_CODE || (result.department ? (result.department.CODE || result.department) : null);

          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadrejectDeptEmp',
              dataTableParameters
            ).subscribe(resp => {
              this.NewProposal = [];
              if (resp && resp.data && resp.data.length !== 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.viewbtn = false;
                    this.editbtn = true;
                  } else {
                    this.viewbtn = true;
                    this.editbtn = false;
                  }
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
        } else if (result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 6 || result.employee[0].empRole.CODE == 7) {
          dataTableParameters['filterData'] = result.EMP_CODE;
          let deptCode = result.DPT_CODE || (result.department ? (result.department.CODE || result.department) : null);
          if (result.employee[0].empRole.CODE == 7) {
            dataTableParameters['DeptCode'] = deptCode;
            dataTableParameters['TableCode'] = null;
          } else if (result.employee[0].empRole.CODE == 6) {
            dataTableParameters['DeptCode'] = null;
            dataTableParameters['TableCode'] = result.EMP_CODE;
          } else {
            dataTableParameters['DeptCode'] = null;
            dataTableParameters['TableCode'] = null;
          }
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadrejectDept',
              dataTableParameters
            ).subscribe(resp => {
              this.NewProposal = [];
              if (resp && resp.data && resp.data.length !== 0) {
                resp.data.forEach(element => {
                  this.viewbtn = true;
                  this.editbtn = false;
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
          title: 'Project No.',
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
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);

    if (result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 6 || result.employee[0].empRole.CODE == 7) {

      this._newProposal.getFormData(data.TRAN_NO).subscribe(data => {
        if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
          Swal.fire("Info!", "This Data Already Approve For Channel Allocation !", "info");

        } else {
          this.router.navigateByUrl("/fundingproposal/approved/" + data.TRAN_NO);
        }


      })

    }

  }

}
