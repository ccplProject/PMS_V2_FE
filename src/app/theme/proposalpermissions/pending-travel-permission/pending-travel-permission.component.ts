import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
// Creating and maintaining form fields with validation 
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert

// // Service File For Handling CRUD Operation
import { ActivatedRoute, Router } from '@angular/router';

// for Ag grid
import { ColDef } from 'ag-grid-community';

// Used to Call API
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { DataTableDirective } from 'angular-datatables';
import { interval, Subject, Subscription } from 'rxjs';
import { data } from 'jquery';
import Swal from 'sweetalert2';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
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
  selector: 'app-pending-travel-permission',
  templateUrl: './pending-travel-permission.component.html',
  styleUrls: ['./pending-travel-permission.component.scss']
})
export class PendingTravelPermissionComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 110 },
    { title: "Req Id", data: "CODE", width: 80 },
    { title: "Travel Plan Name", data: "TRAVEL_PLAN_NAME" },
    { title: "Name", data: "travelNameTran.SHORT_NAME" },
    { title: "Department", data: "travelNameTran.department.NAME" },
    { title: "Scheme name", data: "travelNameTran.scheme.NAME" },
    { title: "Project Title", data: "travelNameTran.PROJECT_NAME" },
    { title: "Funding Agency", data: "travelNameTran.funAjency.NAME" },
    { title: "Duration", data: "travelNameTran.PROJECT_PERIOD" },
    { title: "Cost", data: "travelNameTran.TRAN_AMOUNT" },
    { title: "Project Year", data: "PROJECT_YEAR", render: data => (data.travelNameTran?.PROJECT_YEAR == 1 ? 'First' :'Second') },
    { title: "Approval Stage", render: data => this.getApprovalStage(data) },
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


          dataTableParameters['filterData'] = result.EMP_CODE

          this.http
            .post<DataTableResponse>(
              this.url + '/travel/statusZero/EMP',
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
              console.log("newproposalmaster", this.NewProposalMaster);
              // this.NewProposalMaster = resp.data;
              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else if (result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 1) {
          this.http
            .post<DataTableResponse>(
              this.url + '/travel/statusZero',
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

              // this.NewProposalMaster = resp.data;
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
              this.url + '/travel/statusZerohodnew',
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

              // this.NewProposalMaster = resp.data;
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
              this.url + '/travel/statusZeroDept',
              dataTableParameters
            ).subscribe(resp => {
              if(resp.data.length != 0) {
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

              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }else if (result.employee[0].empRole.CODE == 9) {
  dataTableParameters['filterData'] = result.EMP_CODE;

  this.http
    .post<DataTableResponse>(this.url + '/travel/statusZeroDept1', dataTableParameters)
    .subscribe(resp => {
      if (resp.data && resp.data.length > 0) {
        resp.data.forEach(element => {
          if (element.EMP_CODE == result.EMP_CODE) {
            this.viewbtn = true;
            this.editbtn = true;
          } else {
            this.viewbtn = true;
            this.editbtn = false;
          }
        });
        this.NewProposalMaster = resp.data;
      } else {
        this.NewProposalMaster = [];
        this.viewbtn = false;
        this.editbtn = false;
      }

      console.log("newproposalmaster->>>>", this.NewProposalMaster);

      callback({
        recordsTotal: resp.recordsTotal ?? 0,
        recordsFiltered: resp.recordsTotal ?? 0,
        data: resp.data ?? []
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
          title: 'Permission Id',
          data: 'CODE'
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
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
        {
          title: 'Cost',
          data: 'TRAN_AMOUNT'
        },
         {
          title: 'Project Year',
          data: 'PROJECT_YEAR'
        },
        {
          title: 'Channel Allocation Status',
          data: 'CHANNEL_APPROVAL_ALLOCATION'
        },
        // {
        //    title: 'Project Year',
        //   data: 'PROJECT_YEAR'
        // },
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
    this.router.navigateByUrl("/proposalpermissions/travelPermission/" + data.CODE);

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

    if (result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 7 || result.employee[0].empRole.CODE == 6) {

      this._newProposal.editCheck(data.TRAN_NO).subscribe(data1 => {
        let obj = {};
        obj = data1.travelNameTran.find((ele: any) => ele.CODE == data.CODE && ele.CHANNEL_APPROVAL_ALLOCATION == 1)

        if (obj == undefined) {
          this.router.navigateByUrl("/proposalpermissions/travelPermission/" + data.CODE);
        } else {
          Swal.fire("Info!", "This Data Already Approve For Channel Allocation !", "info");
        }


        // data1.travelNameTran.forEach(element => {
        //   if (data.CODE == element.CODE) {
        //     if (element.CHANNEL_APPROVAL_ALLOCATION == 1) {

        //     } else {
        //     }
        //   }
        // });

      })

    }

    // this.getPendingData(data)
  }

  showTrackModal: boolean = false;
  selectedTrackItem: any = null;

  openTrackModal(data: any) {
    this.selectedTrackItem = data;
    this.showTrackModal = true;
  }

  closeTrackModal() {
    this.showTrackModal = false;
    this.selectedTrackItem = null;
  }

  getApprovalStage(data: any): string {
    if (!data) return '-';
    if (Number(data.HOD_APPROVAL) === 2) {
      return 'Rejected by HOD (विभागप्रमुख नाकारले)';
    }
    if (Number(data.CHANNEL_APPROVAL_ALLOCATION) === 2 || Number(data.STATUS_CODE) === 2) {
      return 'Rejected by Channel (चॅनल नाकारले)';
    }
    if (Number(data.STATUS_CODE) === 1) {
      return 'Fully Approved (पूर्ण मंजूर)';
    }
    if (data.HOD_APPROVAL === null || data.HOD_APPROVAL === undefined || Number(data.HOD_APPROVAL) === 0) {
      return 'Pending at HOD (विभागप्रमुख प्रलंबित)';
    }
    if (Number(data.HOD_APPROVAL) === 1) {
      if (Number(data.DEPARTMENT_TABLE_ALLOCATION_STATUS) === 0 || !data.DEPARTMENT_TABLE_ALLOCATION_STATUS) {
        return 'HOD Approved → Pending Desk Allocation';
      }
      if (Number(data.CHANNEL_APPROVAL_ALLOCATION) === 0 || !data.CHANNEL_APPROVAL_ALLOCATION) {
        const desk = data.DEPARTMENT_ALLOCATED_TABLE ? ` (${data.DEPARTMENT_ALLOCATED_TABLE})` : '';
        return `Pending at Channel${desk}`;
      }
      if (Number(data.CHANNEL_APPROVAL_ALLOCATION) === 1) {
        return 'Channel Approved → Pending Final Sanction';
      }
    }
    return 'Inprocess (प्रक्रियेत)';
  }

  getStageBadgeClass(data: any): string {
    if (!data) return 'badge-secondary';
    if (Number(data.HOD_APPROVAL) === 2 || Number(data.CHANNEL_APPROVAL_ALLOCATION) === 2 || Number(data.STATUS_CODE) === 2) {
      return 'badge-danger';
    }
    if (Number(data.STATUS_CODE) === 1) {
      return 'badge-success';
    }
    if (data.HOD_APPROVAL === null || data.HOD_APPROVAL === undefined || Number(data.HOD_APPROVAL) === 0) {
      return 'badge-warning text-dark';
    }
    if (Number(data.HOD_APPROVAL) === 1) {
      return 'badge-info text-white';
    }
    return 'badge-secondary';
  }

  getStageIcon(data: any): string {
    if (!data) return 'fa fa-clock';
    if (Number(data.HOD_APPROVAL) === 2 || Number(data.CHANNEL_APPROVAL_ALLOCATION) === 2 || Number(data.STATUS_CODE) === 2) {
      return 'fa fa-times-circle';
    }
    if (Number(data.STATUS_CODE) === 1) {
      return 'fa fa-check-circle';
    }
    if (data.HOD_APPROVAL === null || data.HOD_APPROVAL === undefined || Number(data.HOD_APPROVAL) === 0) {
      return 'fa fa-user-clock';
    }
    if (Number(data.HOD_APPROVAL) === 1) {
      return 'fa fa-building-columns';
    }
    return 'fa fa-clock';
  }

}
