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
import { ApprovedProposalService } from './approved-proposal.service'
import { ActivatedRoute, Router } from '@angular/router';
import * as XLSX from 'xlsx';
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
    { title: "Channel Allocation Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.CHANNEL_APPROVAL_ALLOCATION == 0 ?'Inprocess' : data.CHANNEL_APPROVAL_ALLOCATION ==
                          1 ? 'Approved' : data.CHANNEL_APPROVAL_ALLOCATION == 2 ? 'Cancel': '-') },
    { title: "Funding Agency Status", data: "CHANNEL_APPROVAL_ALLOCATION", render: data => (data.FUNDING_AGENCY_STATUS == 0 ?'Inprocess' : data.FUNDING_AGENCY_STATUS == 1 ?
                          'Approved' : data.FUNDING_AGENCY_STATUS == 2 ? 'Cancel': '-') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    this.excepArray = [];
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
  export: boolean = true;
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
  
  excepArray = []
  NewProposal = []
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  constructor(
    private http: HttpClient,
    private _ApprovedProposalService: ApprovedProposalService,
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
          this.export = false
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
                    this.excepArray.push(element);
                  } else {
                    this.NewProposal.push(element);
                    this.excepArray.push(element);
                  }
                })
                this.NewProposalMaster = this.NewProposal
                this.temparray = this.NewProposal

              } else {
                this.NewProposalMaster = resp.data
                this.temparray = resp.data
                this.excepArray = resp.data
              }
              this.NewProposalMaster = resp.data;
              this.temparray = resp.data
              this.excepArray = resp.data
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });

        } else if (result.employee[0].empRole.CODE == 7) {
          dataTableParameters['filterData'] = result.department?.CODE || result.DPT_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/loadApprovedRejectHod',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.NewProposalMaster = resp.data;
                    this.temparray = resp.data
                    this.excepArray = resp.data
                  } else {
                    this.NewProposalMaster = resp.data;
                    this.temparray = resp.data
                    this.excepArray = resp.data
                  }
                })
              } else {
                this.NewProposalMaster = resp.data;
                this.temparray = resp.data
                this.excepArray = resp.data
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
              this.url + '/proposal/loadtableApproveReject',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {

                    this.NewProposalMaster = resp.data;
                    this.temparray = resp.data
                    this.excepArray = resp.data
                  } else {

                    this.NewProposalMaster = resp.data;
                    this.temparray = resp.data
                    this.excepArray = resp.data
                  }
                })
              } else {
                this.NewProposalMaster = resp.data;
                this.temparray = resp.data
                this.excepArray = resp.data
              }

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
                    this.temparray = resp.data
                    this.excepArray = resp.data
                  } else {
                    this.NewProposalMaster = resp.data;
                    this.temparray = resp.data
                    this.excepArray = resp.data
                  }
                })
              } else {
                this.NewProposalMaster = resp.data;
                this.temparray = resp.data
                this.excepArray = resp.data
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
  // for filter
  obj = {}
  temparray: any;
  // Function for column search
  filterObject(ele, type) {
    if (this.obj.hasOwnProperty(type)) {
      if (ele.target.value == '') {
        delete this.obj[type];
      } else {
        this.obj[type] = ele.target.value
      }
    } else {
      this.obj[type] = ele.target.value
    }
    var filtered = this.multiFilter(this.temparray, this.obj);
    this.NewProposalMaster = filtered

    // if (this.userList.length == 0) {
    //   this.isDisabled = true
    // } else {
    //   this.isDisabled = false
    // }
  }

  multiFilter(array, data) {
    const filterKeys = Object.keys(data);
    return array.filter((item) => {
      return filterKeys.every(key => !!~String(item[key]).indexOf(data[key]));
    });
  }

  ngAfterViewInit(): void {
    //append footer to hader
    $('#NewProposalMastertable tfoot tr').appendTo('#NewProposalMastertable thead');
  }



  approveProposalDetails() {

    this._ApprovedProposalService.getFormExcel().subscribe(
      (data1) => {
        let temp = data1
        let tsuccess = ["Project Incharge Name", "Department", "Scheme Name", "Funding Agency Name", "Cost", "Duration", "Hod Status", "Clerk Satatus", "Channel Status", "Funding Agency Status"];
        let success = []
        let Dsuccess = []
        success.push(tsuccess)
        for (let i = 0; i <= temp.length - 1; i++) {
          if (temp[i]['STATUS_CODE'] == 1) {
            temp[i]['HOD_APPROVAL'] = (temp[i]['HOD_APPROVAL'] == 1 ? 'Approve' : 'Pending')
            temp[i]['CHANNEL_APPROVAL_ALLOCATION'] = (temp[i]['CHANNEL_APPROVAL_ALLOCATION'] == 1 ? 'Approve' : 'Pending')
            temp[i]['STATUS_CODE'] = (temp[i]['STATUS_CODE'] == 1 ? 'Approve' : 'Pending')
            temp[i]['FUNDING_AGENCY_STATUS'] = (temp[i]['FUNDING_AGENCY_STATUS'] == 1 ? 'Approve' : 'Pending')

            Dsuccess = []
            Dsuccess.push(temp[i]['SHORT_NAME'])
            Dsuccess.push(temp[i]['department']['NAME'])
            Dsuccess.push(temp[i]['scheme']['NAME'])
            Dsuccess.push(temp[i]['funAjency']['NAME'])
            Dsuccess.push(temp[i]['TRAN_AMOUNT'])
            Dsuccess.push(temp[i]['PROJECT_PERIOD'])
            Dsuccess.push(temp[i]['HOD_APPROVAL'])
            Dsuccess.push(temp[i]['CHANNEL_APPROVAL_ALLOCATION'])
            Dsuccess.push(temp[i]['STATUS_CODE'])
            Dsuccess.push(temp[i]['FUNDING_AGENCY_STATUS'])
            success.push(Dsuccess)
          }
        }

        /* generate worksheet */
        const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(success);

        /* generate workbook and add the worksheet */
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Projects_Status');

        /* save to file */
        XLSX.writeFile(wb, "Project_Incharge_Approve.xlsx");
      })

  }

  pendingProposalDetails() {
    this._ApprovedProposalService.getFormExcel().subscribe(
      (data1) => {
        let temp = data1
        let tsuccess = ["Project Incharge Name", "Department", "Scheme Name", "Funding Agency Name", "Cost", "Duration", "Hod Status", "Clerk Satatus", "Channel Status", "Funding Agency Status"];
        let success = []
        let Dsuccess = []
        success.push(tsuccess)
        for (let i = 0; i <= temp.length - 1; i++) {
          if (temp[i]['STATUS_CODE'] != 1) {
            temp[i]['HOD_APPROVAL'] = (temp[i]['HOD_APPROVAL'] == 1 ? 'Approve' : 'Pending')
            temp[i]['CHANNEL_APPROVAL_ALLOCATION'] = (temp[i]['CHANNEL_APPROVAL_ALLOCATION'] == 1 ? 'Approve' : 'Pending')
            temp[i]['STATUS_CODE'] = (temp[i]['STATUS_CODE'] == 1 ? 'Approve' : 'Pending')
            temp[i]['FUNDING_AGENCY_STATUS'] = (temp[i]['FUNDING_AGENCY_STATUS'] == 1 ? 'Approve' : 'Pending')
            Dsuccess = []
            Dsuccess.push(temp[i]['SHORT_NAME'])
            Dsuccess.push(temp[i]['department']['NAME'])
            Dsuccess.push(temp[i]['scheme']['NAME'])
            Dsuccess.push(temp[i]['funAjency']['NAME'])
            Dsuccess.push(temp[i]['TRAN_AMOUNT'])
            Dsuccess.push(temp[i]['PROJECT_PERIOD'])
            Dsuccess.push(temp[i]['HOD_APPROVAL'])
            Dsuccess.push(temp[i]['CHANNEL_APPROVAL_ALLOCATION'])
            Dsuccess.push(temp[i]['STATUS_CODE'])
            Dsuccess.push(temp[i]['FUNDING_AGENCY_STATUS'])
            success.push(Dsuccess)
          }
        }

        /* generate worksheet */
        const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(success);

        /* generate workbook and add the worksheet */
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Projects_Status');

        /* save to file */
        XLSX.writeFile(wb, "Project_Incharge_Pending.xlsx");
      })


  }
}
