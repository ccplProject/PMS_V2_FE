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
import { PrepareYearlyProgressReportService } from './prepare-yearly-progress-report.service'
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
  selector: 'app-prepare-yearly-progress-report',
  templateUrl: './prepare-yearly-progress-report.component.html',
  styleUrls: ['./prepare-yearly-progress-report.component.scss']
})
export class PrepareYearlyProgressReportComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 130 },
    { title: "Project No.", data: "TRAN_NO" },
    { title: " Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: " Funding Agency", data: "funAjency.NAME" },
    { title: "Duration", data: "PROJECT_PERIOD", align: "right" },
    { title: "Cost", data: "TRAN_AMOUNT", align: "right" }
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
  // variable for date
  datemax: string;
  dtExportButtonOptions: any = {};
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtTrigger: Subject<any> = new Subject();
  constructor(
    private http: HttpClient,
    private _PrepareYearlyProgressReportService: PrepareYearlyProgressReportService,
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
              console.log("Response from backend", resp)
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
      duration: ["", [Validators.pattern, Validators.required]],
      proposedAmt: ["", [Validators.pattern, Validators.required]],
      travelpurpose: [""],
      BudgetHead: [""],
      SanctionedAmount: [""],
      ReceivedAmount: [""],
      ExpenditureDone: [""],
      UsableBalance: [""],
      uticertificate: [""],
      statexpenditure: [""],
      progrepo: [""],
      expenditureamt: [""],
      unspendamt: [""],
    });
  }
  // Method to insert data into database through NestJS
  submit(event) {
     event.preventDefault();
    this.formSubmitted = true;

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
      uticertificate: formVal.uticertificate,
      statexpenditure: formVal.statexpenditure,
      progrepo: formVal.progrepo,
      expenditureamt: formVal.expenditureamt,
      unspendamt: formVal.unspendamt,

    }
    this._PrepareYearlyProgressReportService.postData(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.formSubmitted = false;

    });
     error => {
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
     this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._PrepareYearlyProgressReportService.getFormData(id).subscribe(data => {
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
        uticertificate: data.uticertificate,
        statexpenditure: data.statexpenditure,
        progrepo: data.progrepo,
        expenditureamt: data.expenditureamt,
        unspendamt: data.unspendamt,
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
    this._PrepareYearlyProgressReportService.updateData(data).subscribe(() => {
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
        this._PrepareYearlyProgressReportService.deleteData(id).subscribe(data1 => {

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
    let data = value.toFixed(2);
    $event.target.value = data;
  }
  // Reset Function
  resetForm() {
    this.createForm();
  }
  ngAfterViewInit(): void {
   }

  getPendingData(data) {
    this.router.navigateByUrl("/yearlyProgressReport/yearlyProgressReport/" + data.TRAN_NO);
  }

  // NEW: this eye icon was wired to a method that did not exist (the click did nothing). Opens the same form as the sibling screens.
  viewClickHandler(arg: any): void {
    const id = (arg && typeof arg === 'object') ? arg.TRAN_NO : arg;
    this.router.navigateByUrl("/yearlyProgressReport/yearlyProgressReport/" + id);
  }
}
