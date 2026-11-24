import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { PrepareSixMonthReportService } from './prepare-six-month-report.service'
import { ActivatedRoute, Router } from '@angular/router';
import { DataTableDirective } from 'angular-datatables';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
// datatable Properties for datatable response
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
// For fetching values from backend
interface InterfaceData {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  BudgetHead: string;
  SanctionedAmount: string;
  ReceivedAmount: string;
  ExpenditureDone: string;
  UsableBalance: string;
  fname: string;
  joiningdate: string;
  Appdate: string;
  Mfellowship: string;
  Mfellowshipa: string;
  Mfellowshipb: string;
  Mfellowshipc: string;
}
@Component({
  selector: 'app-prepare-six-month-report',
  templateUrl: './prepare-six-month-report.component.html',
  styleUrls: ['./prepare-six-month-report.component.scss']
})
export class PrepareSixMonthReportComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 130 },
    { title: "Project Number", data: "TRAN_NO" },
    { title: "Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Funding Agency", data: "funAjency.NAME" },
    { title: "Duration", data: "PROJECT_PERIOD", align: "right" },
    { title: "Proposed Amount", data: "TRAN_AMOUNT", align: "right" }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).interfacevariable || [];



  //input field autofocus
  @ViewChild("autofocus") myInputField: ElementRef;
  // api
  url = environment.base_url;
  // Created Form Group
  angForm: UntypedFormGroup;
  //for form validation 
  formSubmitted = false;
  page: number = 1;
  //filter variable
  filterData = {};

  // Store data from backend
  interfacevariable: InterfaceData[];
  NewProposal = []
  timeLeft = 5;
  isShowntable: boolean = true; // show by default
  isShownform: boolean = false; // hidden by default

  // variable for date
  viewbtn: boolean = true
  editbtn: boolean = true
  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  newbtnShow: boolean = false;
  //variable to get Id to update
  updateID: number = 0;
  // for date control
  maxDate: Date;
  minDate: Date;
  bsValue
  disabledate
  dtExportButtonOptions: any = {};
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtTrigger: Subject<any> = new Subject();
  // variable for date
  datemax: string;
  selectedDuration: number;
  selectdurationno = [
    { id: 1, name: "1" },
    { id: 2, name: "2" },
    { id: 3, name: "3" },
    { id: 4, name: "4" },
    { id: 5, name: "5" },
    { id: 6, name: "6" },
    { id: 7, name: "7" },
    { id: 8, name: "8" },
    { id: 9, name: "9" },
    { id: 10, name: "10" },
    { id: 11, name: "11" },
    { id: 12, name: "12" },
    { id: 13, name: "13" },
    { id: 14, name: "14" },
    { id: 15, name: "15" },
    { id: 16, name: "16" },
    { id: 17, name: "17" },
    { id: 18, name: "18" },
    { id: 19, name: "19" },
    { id: 20, name: "20" },
    { id: 21, name: "21" },
    { id: 22, name: "22" },
    { id: 23, name: "23" },
    { id: 24, name: "24" },
    { id: 25, name: "25" },
    { id: 26, name: "26" },
    { id: 27, name: "27" },
    { id: 28, name: "28" },
    { id: 29, name: "29" },
    { id: 30, name: "30" },
    { id: 31, name: "31" },
    { id: 32, name: "32" },
    { id: 33, name: "33" },
    { id: 34, name: "34" },
    { id: 35, name: "35" },
    { id: 36, name: "36" },
    { id: 37, name: "37" },
    { id: 38, name: "38" },
    { id: 39, name: "39" },
    { id: 40, name: "40" },
    { id: 41, name: "41" },
    { id: 42, name: "42" },
    { id: 43, name: "43" },
    { id: 44, name: "44" },
    { id: 45, name: "45" },
    { id: 46, name: "46" },
    { id: 47, name: "47" },
    { id: 48, name: "48" },
    { id: 49, name: "49" },
    { id: 50, name: "50" },
    { id: 51, name: "51" },
    { id: 52, name: "52" },
    { id: 53, name: "53" },
    { id: 54, name: "54" },
    { id: 55, name: "55" },
    { id: 56, name: "56" },
    { id: 57, name: "57" },
    { id: 58, name: "58" },
    { id: 59, name: "59" },
    { id: 60, name: "60" },
  ];
  constructor(
    private http: HttpClient,
    private _PrepareSixMonthReportService: PrepareSixMonthReportService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public router: Router,
  ) {
    this.maxDate = new Date();
    this.minDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());
  }
  ngOnInit(): void {
    this.createForm();
    this.dtExportButtonOptions = {
      pagingType: 'full_numbers',
      paging: true,
      pageLength: 10,
      serverSide: true,
      processing: true,

      ajax: (dataTableParameters: any, callback: (arg0: { recordsTotal: number; recordsFiltered: number; data: any[]; }) => void) => {

        dataTableParameters.minNumber = dataTableParameters.start + 1;
        dataTableParameters.maxNumber =
          dataTableParameters.start + dataTableParameters.length;
        let datatableRequestParam: any;
        this.page = dataTableParameters.start / dataTableParameters.length;
        dataTableParameters.columns.forEach((element: { search: { value: string; }; data: PropertyKey; value: any; }) => {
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
              this.url + '/proposal/alloChannelEmp',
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
                this.interfacevariable = this.NewProposal
              } else {
                this.interfacevariable = resp.data
              }
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        } else if (result.employee[0].empRole.CODE == 2 || result.employee[0].empRole.CODE == 1) {
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/alloChannel',
              dataTableParameters
            ).subscribe(resp => {
               if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.viewbtn = true
                    this.editbtn = true
                    this.interfacevariable = resp.data;
                  } else {
                    this.viewbtn = true
                    this.editbtn = false
                    this.interfacevariable = resp.data;
                  }
                })
              } else {
                this.interfacevariable = resp.data;
              }

              // this.interfacevariable = resp.data;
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
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
        {
          title: 'Cost',
          data: 'TRAN_AMOUNT'
        },
      ],
      dom: 'Blrtip',
    };
  }
  // Method to handle validation of form
  createForm() {
    this.angForm = this.fb.group({
      name: [""],
      department: [""],
      schemeName: [""],
      projectTitle: [""],
      fundAgency: [""],
      duration: [""],
      proposedAmt: [""],
      travelpurpose: [""],
      BudgetHead: [""],
      SanctionedAmount: [""],
      ReceivedAmount: [""],
      ExpenditureDone: [""],
      UsableBalance: [""],
      sixmonthrepo: [""],
    });
  }
  // Method to insert data into database through NestJS
  submit(event) {
    //
    event.preventDefault();
    this.formSubmitted = true;

    // if (this.angForm.valid) {
     const formVal = this.angForm.value;
    const dataToSend = {
      name: formVal.name,
      department: formVal.department,
      schemeName: formVal.schemeName,
      projectTitle: formVal.projectTitle,
      fundAgency: formVal.fundAgency,
      duration: formVal.duration,
      proposedAmt: formVal.proposedAmt,
      travelpurpose: formVal.travelpurpose,
      BudgetHead: formVal.BudgetHead,
      SanctionedAmount: formVal.SanctionedAmount,
      ReceivedAmount: formVal.ReceivedAmount,
      ExpenditureDone: formVal.ExpenditureDone,
      UsableBalance: formVal.UsableBalance,
      sixmonthrepo: formVal.sixmonthrepo,

    }
    this._PrepareSixMonthReportService.postData(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.formSubmitted = false;

    });
    // }
    error => {
      //  //
      if (error.error.statusCode == 500) {
        Swal.fire({
          title: '',
          text: "Server connection issue error code 500",
          icon: 'error',
          confirmButtonColor: '#229954',
          confirmButtonText: 'OK'
        })
      }
      else if (error.error.statusCode == 404) {
        Swal.fire({
          title: '',
          text: "Failed to load resource: the server responded with a status of 404 (Not Found)",
          icon: 'error',
          confirmButtonColor: '#229954',
          confirmButtonText: 'OK'
        })
      }
      else {
        console.log(error)
      }

    }
    //To clear form
    this.resetForm();
  }
  //Method for append data into fields
  editClickHandler(id) {
    // //
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._PrepareSixMonthReportService.getFormData(id).subscribe(data => {
      this.updateID = data.id;
      this.angForm.setValue({
        name: data.name,
        department: data.department,
        schemeName: data.schemeName,
        projectTitle: data.projectTitle,
        fundAgency: data.fundAgency,
        duration: data.duration,
        proposedAmt: data.proposedAmt,
        travelpurpose: data.travelpurpose,
        BudgetHead: data.BudgetHead,
        SanctionedAmount: data.SanctionedAmount,
        ReceivedAmount: data.ReceivedAmount,
        ExpenditureDone: data.ExpenditureDone,
        UsableBalance: data.UsableBalance,
        sixmonthrepo: data.sixmonthrepo,
      })
    })
  }
  addNewData() {
    this.showButton = true;
    this.updateShow = false;
    this.newbtnShow = false;
    this.resetForm();
  }
  //Method for update data 
  updateData() {
    let data = this.angForm.value;
    data['id'] = this.updateID;
    this._PrepareSixMonthReportService.updateData(data).subscribe(() => {
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.showButton = true;
      this.updateShow = false;
      this.newbtnShow = false;

      this.resetForm();
    })
  }

  //Method for delete data
  delClickHandler(id: number) {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to Delete Data.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#229954',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this._PrepareSixMonthReportService.deleteData(id).subscribe(data1 => {

          Swal.fire(
            'Deleted!',
            'Your data has been deleted.',
            'success'
          )
        }), (error) => {
          console.log(error)
        }

      } else if (
        result.dismiss === Swal.DismissReason.cancel
      ) {
        Swal.fire(
          'Cancelled',
          'Your data is safe.',
          'error'
        )
      }
    })
  }

  // Method for add decimal point and INR symbol
  decimalAllContent($event) {
    let value = Number($event.target.value);
    let data = "₹ " + value.toFixed(2);
    $event.target.value = data;
  }
  // Reset Function
  resetForm() {
    this.createForm();
  }
  ngAfterViewInit(): void {
    // this.myInputField.nativeElement.focus();
  }


  getPendingData(data) {
    this.router.navigateByUrl("/sixMonthlyReport/sixMonthReport/" + data.TRAN_NO);
  }


  // getPendingData(data) {

  //   let data1: any = localStorage.getItem('user');
  //   let result = JSON.parse(data1);
  //   this.router.navigateByUrl("/fellowship/updateFellow/" + data.CODE);

  // }

  // NEW: this eye icon was wired to a method that did not exist (the click did nothing). Opens the same form as the sibling screens.
  viewClickHandler(arg: any): void {
    const id = (arg && typeof arg === 'object') ? arg.TRAN_NO : arg;
    this.router.navigateByUrl("/sixMonthlyReport/sixMonthReport/" + id);
  }
}
