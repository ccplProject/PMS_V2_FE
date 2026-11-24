import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
// Used to Call API
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { NewProposalComponent } from '../new-proposal/new-proposal.component';
import { DataTableDirective } from 'angular-datatables';
import { Subject, Subscription } from 'rxjs';
import { NewProposalService } from '../new-proposal/new-proposal.service';
import Swal from 'sweetalert2';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
import { getCurrentDeskInfo } from 'src/app/shared/desk-tracker.util';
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
  selector: 'app-pending-approval',
  templateUrl: './pending-approval.component.html',
  styleUrls: ['./pending-approval.component.scss']
})
export class PendingApprovalComponent implements OnInit {
  // new-proposal component
  @ViewChild(NewProposalComponent) child: NewProposalComponent;
  @ViewChild('triggerhide') myDiv: ElementRef<HTMLElement>;

  // ---- bways-grid (replaces angular-datatables on this screen) ----
  @ViewChild(PmsGridComponent) pmsGrid: PmsGridComponent;
  private statusText = (v: any) => v == 0 ? 'Inprocess' : v == 1 ? 'Approved' : v == 2 ? 'Cancel' : '-';
  pmsColumns: PmsGridColumn[] = [
    { title: 'Action', actions: true },
    { title: 'Project Number', data: 'TRAN_NO', width: 130 },
    { title: 'Name', data: 'SHORT_NAME' },
    { title: 'Department', data: 'department.NAME' },
    { title: 'Funding Agency', data: 'funAjency.NAME' },
    { title: 'Scheme name', data: 'scheme.NAME' },
    { title: 'Project Title', data: 'PROJECT_NAME', width: 220 },
    { title: 'Proposed Amount', data: 'TRAN_AMOUNT', align: 'right', width: 150 },
    { title: 'Duration', data: 'PROJECT_PERIOD', align: 'right', width: 110 },
    { title: 'HOD Status', render: r => this.statusText(r.HOD_APPROVAL), align: 'center', width: 130 },
    { title: 'Channel Allocation Status', render: r => this.statusText(r.CHANNEL_APPROVAL_ALLOCATION), align: 'center', width: 190 },
    { title: 'Status', render: r => this.statusText(r.STATUS_CODE), width: 120 },
    { title: 'सध्याचे टेबल (Current Desk)', render: r => {
      const d = getCurrentDeskInfo(r);
      return d.deskTitle + ' (' + d.statusText + ')';
    }, width: 260 },
    { title: 'संपर्क (Contact)', render: r => {
      const d = getCurrentDeskInfo(r);
      return d.contactPerson + ' (' + d.contactPhone + ')';
    }, width: 220 },
  ];
  // the old DataTables ajax function is reused as it is; the PI branch used to keep pushing rows of every visited page
  // into this.NewProposal (duplicates when paging), so it is emptied before each request
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => this.NewProposalMaster || [];

  dtExportButtonOptions: any = {};
  // OLD: dtElement: DataTableDirective;   (never had @ViewChild, so ngAfterViewInit/getData threw "undefined.dtInstance")
  dtElement: DataTableDirective;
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
  result:any;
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
         this.result = JSON.parse(data);
        // --------------------------------------------- PI Login --------------------------------------------
        if (this.result.employee[0].empRole.CODE == 4) {
          dataTableParameters['filterData'] = this.result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/emp',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == this.result.EMP_CODE) {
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
        }
        // else if (result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 1) {
        //   this.http
        //     .post<DataTableResponse>(
        //       this.url + '/proposal/',
        //       dataTableParameters
        //     ).subscribe(resp => {
        //       if (resp.data.length != 0) {
        //         resp.data.forEach(element => {
        //           if (element.EMP_CODE == result.EMP_CODE) {
        //             this.viewbtn = true
        //             this.editbtn = true
        //             this.NewProposalMaster = resp.data;
        //           } else {
        //             this.viewbtn = true
        //             this.editbtn = false
        //             this.NewProposalMaster = resp.data;
        //           }
        //         })
        //       } else {
        //         this.NewProposalMaster = resp.data;
        //       }

        //       // this.NewProposalMaster = resp.data;
        //       callback({
        //         recordsTotal: resp.recordsTotal,
        //         recordsFiltered: resp.recordsTotal,
        //         data: []
        //       });
        //     });
        // } 


        // --------------------------------------------- HOD Login --------------------------------------------

        else if (this.result.employee[0].empRole.CODE == 7) {
          dataTableParameters['filterData'] = this.result.department.CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadPendingHod',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == this.result.EMP_CODE) {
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
        }
        // --------------------------------------------- Table Login --------------------------------------------

        else if (this.result.employee[0].empRole.CODE == 6) {
          debugger
          dataTableParameters['filterData'] = this.result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadtabledata',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == this.result.EMP_CODE) {
                    this.viewbtn = true
                    this.editbtn = true
                    this.NewProposalMaster = resp.data;
                    // alert(1)
                  } else {
                    this.viewbtn = true
                    this.editbtn = false
                    this.NewProposalMaster = resp.data;
                    // alert(2)
                  }
                })
              } else {
                // alert(3)
                this.NewProposalMaster = resp.data;
                console.log("this.NewProposalMaster", this.NewProposalMaster);
              }
                console.log("this.NewProposalMaster2", this.NewProposalMaster);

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
        // this.result.employee[0].empRole.CODE == 7 ?
          // {
          //   title: 'Table/Clerk Status',
          //   data: 'HOD_APPROVAL'
          // } : {
        {
          title: 'HOD Status',
            data: 'HOD_APPROVAL'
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

    // this.router.navigateByUrl("/MyProjectProposal/newProposal", { state: obj });
    this.router.navigateByUrl("/MyProjectProposal/newProposal/" + data.TRAN_NO);

  }

  public getData(value): void {
    let el: HTMLElement = this.myDiv.nativeElement;
    el.click();
    // OLD: this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => { dtInstance.ajax.reload() });
    if (this.pmsGrid) { this.pmsGrid.reload(); }
  }

  viewClickHandler(data): void {
    // this.router.navigate(['/fundingproposal/approved']);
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

  ngAfterViewInit(): void {
    // OLD (DataTables footer search wiring, not used with bways-grid):
    // //  this.ngSelect.focus();
    // this.dtTrigger.next(undefined);
    // this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
    // dtInstance.columns().every(function () {
    // const that = this;
    // $('#NewProposalMastertable tfoot tr').appendTo('#NewProposalMastertable thead');
    // $("input", this.footer()).on("keyup change", function () {
    // if (this["value"] != "") {
    // that.search(this["value"]).draw();
    // } else {
    // that.search(this["value"]).draw();
    // }
    // });
    // });
    // });
    // }
    // 
  }
}
