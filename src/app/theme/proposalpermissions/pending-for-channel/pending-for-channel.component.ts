import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
// Displaying Sweet Alert

// // Service File For Handling CRUD Operation
import { ActivatedRoute, Router } from '@angular/router';
// Used to Call API
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { DataTableDirective } from 'angular-datatables';
import { interval, Subject, Subscription } from 'rxjs';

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
  selector: 'app-pending-for-channel',
  templateUrl: './pending-for-channel.component.html',
  styleUrls: ['./pending-for-channel.component.scss']
})
export class PendingForChannelComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "TRAN_NO" },
    { title: " Name", data: "itemTran.SHORT_NAME" },
    { title: "Department", data: "itemTran.department.NAME" },
    { title: "Scheme name", data: "itemTran.scheme.NAME" },
    { title: "Project Title", data: "itemTran.PROJECT_NAME" },
    { title: "Funding Agency", data: "itemTran.funAjency.NAME" },
    { title: "Project Year", data: "itemTran.PROJECT_YEAR" },
    { title: "Channel Allocation Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.CHANNEL_APPROVAL_ALLOCATION == 0 ?'Inprocess' :
                                                    data.CHANNEL_APPROVAL_ALLOCATION == 1 ? 'Approved' :
                                                    data.CHANNEL_APPROVAL_ALLOCATION == 2 ? 'Cancel': '-') },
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
              this.url + '/item-purchase/statusOneEmp',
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
        // OLD: } else if (result.employee[0].empRole.CODE == 10 || result.employee[0].empRole.CODE == 11) {
        // NEW: PVC (12) and VC (13) also need the in-process / returned-by-next-approver list (status 0 or 2); the old
        // fallback list (statusOnechannel = status 1 only) never showed a request that VC rejected back to PVC.
        } else if ([10, 11, 12, 13].includes(Number(result.employee[0].empRole.CODE))) {

          dataTableParameters['filterData'] = result.EMP_CODE

          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusCodeZeroDataChannel',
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
        } else {
          this.http
            .post<DataTableResponse>(
              this.url + '/item-purchase/statusOnechannel',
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
    this.router.navigateByUrl("/proposalpermissions/itemPurchasePermission/" + data.TRAN_NO);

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

    // if (result.empRole.CODE == 1 || result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 5) {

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
