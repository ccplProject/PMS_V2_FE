import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { FormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
import { DataTableDirective } from 'angular-datatables';
import { environment } from 'src/environments/environment';
import { ActivatedRoute, Router } from '@angular/router';
import { RequestForItemPermissionService } from './request-for-item-purchase-permission.service'
import { checkProjectYearLock } from 'src/app/shared/project-lock.util';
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
  selector: 'app-request-for-item-purchase-permission',
  templateUrl: './request-for-item-purchase-permission.component.html',
  styleUrls: ['./request-for-item-purchase-permission.component.scss']
})
export class RequestForItemPurchasePermissionComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Item Code", data: "TRAN_NO" },
    { title: "Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Funding Agency", data: "funAjency.NAME" },
    { title: "Project Year", data: "PROJECT_YEAR", render: data => (data.PROJECT_YEAR == 1 ? 'First' : 'Second') },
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
  dtOptions: DataTables.Settings = {};
  constructor(
    private http: HttpClient,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    public _service: RequestForItemPermissionService,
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
            //alloChannelEmpOther
            .post<DataTableResponse>(
              this.url + '/proposal/alloChannelEmpTravel',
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
                console.log("NewProposalMaster", this.NewProposalMaster)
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

        } else {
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
          title: 'Item Code',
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

  };

  viewform(info: any): void {
    this.router.navigate(['/MyProjectProposal/newProposal']);

  }



  viewClickHandler(TRAN_NO): void {
    const proposal = this.NewProposalMaster ? this.NewProposalMaster.find((x: any) => x.TRAN_NO == TRAN_NO) : null;
    if (proposal && checkProjectYearLock(proposal)) {
      return;
    }
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);

    this._service.getItemdata(TRAN_NO).subscribe(data => {
      this.router.navigateByUrl("/proposalpermissions/item/" + TRAN_NO);
    });
  }

  getPendingData(TRAN_NO) {
    const proposal = this.NewProposalMaster ? this.NewProposalMaster.find((x: any) => x.TRAN_NO == TRAN_NO) : null;
    if (proposal && checkProjectYearLock(proposal)) {
      return;
    }
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    this._service.getItemdata(TRAN_NO).subscribe(data => {
      if (data.length != 0) {
        Swal.fire("Info!", "This Data Already Apply For travel Permission !", "info");
      } else {
        this.router.navigateByUrl("/proposalpermissions/itemPurchasePermission/" + TRAN_NO);
      }
    });
  }
}
