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
  selector: 'app-pending-item-permission',
  templateUrl: './pending-item-permission.component.html',
  styleUrls: ['./pending-item-permission.component.scss']
})
export class PendingItemPermissionComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Item Code", data: "itemTran.TRAN_NO" },
    { title: " Name", data: "itemTran.SHORT_NAME" },
    { title: "Department", data: "itemTran.department.NAME" },
    { title: "Funding Agency", data: "itemTran.funAjency.NAME" },
    { title: "Scheme name", data: "itemTran.scheme.NAME" },
    { title: "Project Title", data: "itemTran.PROJECT_NAME" },
    { title: "Project Year", data: "itemTran.PROJECT_YEAR" },
    { title: "Channel Allocation Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.CHANNEL_APPROVAL_ALLOCATION == 0 ?'Inprocess' : data.CHANNEL_APPROVAL_ALLOCATION == 1 ? 'Approved' : data.CHANNEL_APPROVAL_ALLOCATION == 2 ? 'Cancel': '-') },
    // OLD: { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 0 ?'Inprocess' : data.STATUS_CODE == 1 ? 'Approved' : data.STATUS_CODE == 2 ? 'Cancel': '-') }
    // NEW: status 2 shown as 'Rejected' (was 'Cancel') so the clerk can tell a returned request from a new one
    { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 0 ?'Inprocess' : data.STATUS_CODE == 1 ? 'Approved' : data.STATUS_CODE == 2 ? 'Rejected': '-') },
    // NEW: who rejected + the comment (latest rejected channel row). Empty for requests that were not rejected.
    { title: "Remark", data: "ItemID", render: data => {
        if (data.STATUS_CODE != 2 || !Array.isArray(data.ItemID)) { return ''; }
        const rejected = data.ItemID.filter(c => c.STATUS_CODE == 2).sort((a, b) => Number(b.CODE || 0) - Number(a.CODE || 0))[0];
        if (!rejected) { return ''; }
        return 'Rejected by ' + (rejected.EMP_ROLE_NAME || '') + (rejected.EMP_NAME ? ' (' + rejected.EMP_NAME + ')' : '') + (rejected.CHANN_COMMENT ? ': ' + rejected.CHANN_COMMENT : '');
      } }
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
              this.url + '/item-purchase/statusZeroEmp',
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
                console.log("NewProposalMaster", this.NewProposalMaster);
              } else {
                this.NewProposalMaster = resp.data
                console.log("else NewProposalMaster ->>>", this.NewProposalMaster);

              }
              // this.NewProposalMaster = resp.data;
              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else if (result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 5) {
          // admin 
          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusZero1',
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
                this.NewProposalMaster = [];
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
              this.url + '/item-purchase/statusZero',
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
              this.url + '/item-purchase/statusZeroTable',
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

              this.NewProposalMaster = resp.data;

              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }
        else if (result.employee[0].empRole.CODE == 9) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusCodeZeroSuperident',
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
              console.log('resp.data', resp.data)

              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else if (result.employee[0].empRole.CODE == 10) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusCodeZeroSuperident',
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
              console.log('resp.data', resp.data)

              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }
        else if (result.employee[0].empRole.CODE == 11) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusCodeZeroSuperident',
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
              console.log('resp.data', resp.data)

              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else if (result.employee[0].empRole.CODE == 12) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusCodeZeroSuperident',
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
              console.log('resp.data', resp.data)

              // this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }
        else if (result.employee[0].empRole.CODE == 13) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusCodeZeroSuperident',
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
              console.log('resp.data', resp.data)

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
          title: 'Item Code',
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
          title: 'Project Year',
          data: 'PROJECT_YEAR'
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

    this.router.navigateByUrl("/proposalpermissions/itemPurchasePermission/" + data.CODE);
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

    // if (result.employee[0].empRole.CODE == 1 || result.employee[0].empRole.CODE == 2 ||result.employee[0].empRole.CODE == 5) {

    // this._newProposal.getFormData(data.TRAN_NO).subscribe(data => {
    // if (data.itemTran[0].CHANNEL_APPROVAL_ALLOCATION == 1) {
    //   Swal.fire("Info!", "This Data Already Approve For Channel Allocation !", "info");

    // } else {
    this.router.navigateByUrl("/proposalpermissions/itemPurchasePermission/" + data.CODE);
    // }
    // })

    // }

    // this.getPendingData(data)
  }
}
