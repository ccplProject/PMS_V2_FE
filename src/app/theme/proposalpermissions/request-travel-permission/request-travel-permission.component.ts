import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { FormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// 
import { environment } from 'src/environments/environment';
import { RequestTravelPermissionService } from './request-travel-permission.service'
import { ActivatedRoute, Router } from '@angular/router';
import { checkProjectYearLock } from 'src/app/shared/project-lock.util';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';

// For fetching values from backend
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
  selector: 'app-request-travel-permission',
  templateUrl: './request-travel-permission.component.html',
  styleUrls: ['./request-travel-permission.component.scss']
})
export class RequestTravelPermissionComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Req Travel id", data: "TRAN_NO" },
    { title: "Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Funding Agency", data: "funAjency.NAME" },
    { title: "Scheme Name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Duration", data: "PROJECT_PERIOD" },
    { title: "Proposed Amount", data: "TRAN_AMOUNT" },
    { title: "Project Year", data: "PROJECT_YEAR", render: data => (data.PROJECT_YEAR == 1 ? 'first' : 'second') },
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
    public _RequestTravelPermissionService: RequestTravelPermissionService,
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

        //--------------------------------------------- PI role -----------------------------------------

        // if (result.employee[0].empRole.CODE == 4) {
        //   dataTableParameters['filterData'] = result.EMP_CODE
        //   alert("1")
        //   this.http
        //     .post<DataTableResponse>(
        //       this.url + '/proposal/alloChannelEmpTravel',
        //       dataTableParameters
        //     ).subscribe(resp => {
        //       console.log("Response:", resp)
        //       if (resp.data.length != 0) {
        //         resp.data.forEach(element => {
        //           if (element.EMP_CODE == result.EMP_CODE) {
        //             this.NewProposal.push(element);
        //           } else {
        //             this.NewProposal.push(element);
        //           }
        //         })
        //         this.NewProposalMaster = this.NewProposal
        //         console.log("NewProposalMaster", this.NewProposalMaster);
        //       } else {
        //         this.NewProposalMaster = resp.data
        //         console.log("NewProposalMaster ->>", this.NewProposalMaster);
        //       }
        //       this.NewProposalMaster = resp.data;
        //       console.log("NewProposalMaster 2", this.NewProposalMaster);
        //       callback({
        //         recordsTotal: resp.recordsTotal,
        //         recordsFiltered: resp.recordsTotal,
        //         data: resp.data   // not []
        //       });
        //     });
        // } else {

        if (result.employee[0].empRole.CODE == 4) {
          dataTableParameters['filterData'] = result.EMP_CODE;

          this.http.post<DataTableResponse>(
            this.url + '/proposal/alloChannelEmpTravel',
            dataTableParameters
          ).subscribe(resp => {
            console.log("Response:", resp);

            if (resp.data && resp.data.length > 0) {
              this.NewProposal = resp.data;
            } else {
              this.NewProposal = [];
            }

            this.NewProposalMaster = this.NewProposal;
            console.log("NewProposalMaster", this.NewProposalMaster);

            // ✅ Important: return data to the datatable
            callback({
              recordsTotal: resp.recordsTotal,
              recordsFiltered: resp.recordsTotal,
              data: [],   // not []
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

              // this.NewProposalMaster = resp.data;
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
          title: 'Req Travel id',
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
          title: 'Funding Agency',
          data: 'funAjency.NAME'
        },
        {
          title: 'Scheme Name',
          data: 'scheme.NAME'
        },
        {
          title: 'Project Title',
          data: 'PROJECT_NAME'
        },
        {
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
        {
          title: 'Proposed Amount',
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
    const proposal = this.NewProposalMaster ? this.NewProposalMaster.find((x: any) => x.TRAN_NO == TRAN_NO) : null;
    if (proposal && checkProjectYearLock(proposal)) {
      return;
    }
    this._RequestTravelPermissionService.checkPending(TRAN_NO).subscribe({
      next: (res: any) => {
        if (res && res.hasPending) {
          Swal.fire('सूचना (Notice)', 'या प्रस्तावासाठी आधीच प्रवास परवानगी प्रक्रिया प्रलंबित आहे (Pending Travel Permission Request already exists).', 'warning');
          this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");
          return;
        }
        this._RequestTravelPermissionService.gettraveldata(TRAN_NO).subscribe(data => {
          this.router.navigateByUrl("/proposalpermissions/travel/" + TRAN_NO);
        });
      },
      error: () => {
        this._RequestTravelPermissionService.gettraveldata(TRAN_NO).subscribe(data => {
          this.router.navigateByUrl("/proposalpermissions/travel/" + TRAN_NO);
        });
      }
    });
  }

  getPendingData(TRAN_NO) {
    const proposal = this.NewProposalMaster ? this.NewProposalMaster.find((x: any) => x.TRAN_NO == TRAN_NO) : null;
    if (proposal && checkProjectYearLock(proposal)) {
      return;
    }
    this._RequestTravelPermissionService.checkPending(TRAN_NO).subscribe({
      next: (res: any) => {
        if (res && res.hasPending) {
          Swal.fire('सूचना (Notice)', 'या प्रस्तावासाठी आधीच प्रवास परवानगी प्रक्रिया प्रलंबित आहे (Pending Travel Permission Request already exists).', 'warning');
          this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");
          return;
        }
        this._RequestTravelPermissionService.gettraveldata(TRAN_NO).subscribe(data => {
          this.router.navigateByUrl("/proposalpermissions/travel/" + TRAN_NO);
        });
      },
      error: () => {
        this._RequestTravelPermissionService.gettraveldata(TRAN_NO).subscribe(data => {
          this.router.navigateByUrl("/proposalpermissions/travel/" + TRAN_NO);
        });
      }
    });
  }
}
