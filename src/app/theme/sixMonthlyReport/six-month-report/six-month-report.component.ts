import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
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
import { ActivatedRoute, Router } from '@angular/router';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { allowanceDropdownService } from "../../../shared/Dropdown/allowance.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { SixMonthReportService } from './six-month-report.service'
import * as moment from 'moment';
import { NgSelectConfig } from '@ng-select/ng-select';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { first } from 'rxjs/operators';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { withFileToken } from 'src/app/shared/file-url';
// For fetching values from backend
interface PREPSIXMONTHREPO {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  proposedAmt: string;
  travelpurpose: string;
  BudgetHead: string;
  SanctionedAmount: string;
  ReceivedAmount: string;
  ExpenditureDone: string;
  UsableBalance: string;
  sixmonthrepo: string;
}

@Component({
  selector: 'app-six-month-report',
  templateUrl: './six-month-report.component.html',
  styleUrls: ['./six-month-report.component.scss']
})
export class SixMonthReportComponent implements OnInit {

  //input field autofocus
  @ViewChild("autofocus") myInputField: ElementRef;
  // api
  url = environment.base_url;
  // Created Form Group
  angForm: UntypedFormGroup;
  //for form validation 
  formSubmitted = false;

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

  @Input() childMessage: string;
  myDiv: any;
  ProposalData: any;
  id: any;
  duration
  allowance
  departmentname
  schemename
  fundAgencyname
  selectHead
  ngduration: any = null
  ngDepartment: any = null
  ngschemename: any = null
  ngfundAgency: any = null
  ngselectHead: any = null
  ngselectSubHead: any = null
  constructor(
    private http: HttpClient,
    private _PrepareSixMonthReportService: SixMonthReportService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private _service: SixMonthReportService,
    private config: NgSelectConfig,
    // for dropdown
    public sanitizer: DomSanitizer,
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public _allowanceDropdown: allowanceDropdownService,
    private _newProposal: NewProposalService,
    public _documentDropdown: DocumentDropdownService,
  ) {
    this.maxDate = new Date();
    this.minDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());


    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
    this.editClickHandler(this.id)

    if (this.childMessage != undefined) {
      this.editClickHandler(this.childMessage);
      // this.disabledfield();

      this.resetForm();
    }
    this.maxDate = new Date();
    // this.minDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    // this.minDate.setDate(this.minDate.getDate());

    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
  }
  ngOnInit(): void {
    this.createForm();

  
    this._allowanceDropdown.getallowanceList().pipe(first()).subscribe((data) => {
      this.allowance = data;
    });

    this._DepartmentDropdown.getdepartmentList().pipe(first()).subscribe((data) => {
      this.departmentname = data;
    });
    this._SchemeDropdown.getschemeList().pipe(first()).subscribe((data) => {
      this.schemename = data;
    });
    this._FundingAgencyDropdown.getfundingAgencyList().pipe(first()).subscribe((data) => {

      this.fundAgencyname = data;

    });
    this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data) => {
      this.selectHead = data;
    });

    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {


      data.forEach(element => {

        if (element.name == 7) {
          this.documentMaster1.push(element);
        }
        // this.documentMaster.push()
      })

      this.documentMaster = this.documentMaster1;
    });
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

  imageObject = new Array();
  selectedImgArrayDetails = [];
  fileChangeEvent(event: Event, id, valueid) {

    let result
    let arr = [];
    let me = this;
    let obj = {};
    let selectedObj = {};
    let file = (event.target as HTMLInputElement).files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async function (ele: any) {

      result = await reader.result;
      let selecetedImg = ele.target.result;
      selectedObj[valueid] = selecetedImg
      obj[valueid] = result;
    };
    reader.onerror = function (error) {
      console.log('Error: ', error);
    };

    let isExist: boolean = false
    for (let element of this.imageObject) {
      if (Number(Object.keys(element)[0]) == valueid) {
        isExist = true
        reader.onload = async function (ele: any) {
          result = await reader.result;
          let selecetedImg = ele.target.result;
          selectedObj[valueid] = selecetedImg
          obj[valueid] = result;
          element[valueid] = result
        };
        break
      }
    }
    if (!isExist) {
      reader.onload = async function (ele: any) {
        result = await reader.result;
        let selecetedImg = ele.target.result;
        selectedObj[valueid] = selecetedImg
        obj[valueid] = result;
      };
      this.imageObject.push(obj);
      this.selectedImgArrayDetails.push(selectedObj);
    }

  }

  documentMaster = []
  isImgPreview: boolean = false
  documentMaster1 = []
  selectedImagePreview: string = "";
  urlMap: SafeResourceUrl
  viewImagePreview(ele, id) {

    for (const [key, value] of Object.entries(this.selectedImgArrayDetails)) {
      let jsonObj = value;
      Object.keys(jsonObj).forEach(key => {

        if (id == key) {
          this.isImgPreview = true
          this.selectedImagePreview = jsonObj[key];
          this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedImagePreview);
          throw 'Break';
        }
        else {
          this.isImgPreview = false
          this.selectedImagePreview = ''
        }
      });
    }
  }


  // for counter 1 to 100
  counter(i: number) {
    return new Array(i);
  }
  // Method to insert data into database through NestJS
  submit(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    if (this.imageObject.length != 0) {
      const formVal = this.angForm.value;
      const dataToSend = {
        TRAN_NO: this.updateID,
        USER: result.USERNAME,
        File: this.imageObject
      }
       this._PrepareSixMonthReportService.postData(dataToSend).subscribe(data1 => {
        this.router.navigate(['/sixMonthlyReport/prepareSixMonthReport']);
        Swal.fire('Success!', 'Data Added Successfully !', 'success');
        this.formSubmitted = false;

      });
    }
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

  selectedImagePreview1: string = "";
  UpdateButton: boolean = false
  backButton: boolean = false
  //Method for append data into fields
  editClickHandler(TRAN_NO) {
    // //
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
       this.showButton = true;

      this.backButton = true;
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.UpdateButton = false;

      } else {
        this.UpdateButton = true;
      }

      this.updateID = data.TRAN_NO;
      // this.griddata = data.proposedBudget
      // this.ngfundAgency = data.funAjency.CODE
      // this.multitravel1 = data.travelTran
      // this.multitravel = data.travelTran[0].travelPermission

      // this.CODE = data.fellowTran[0].CODE
       this.angForm.patchValue({
        // 'TRAN_TYPE': 1,
        // 'TRAN_SUBTYPE':1,
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,

        // proposed budget data
        // 'GRIDDATA': this.griddata,
      })
      // this.allowanceGrid = data.fellowTran[0].fellowI
      // this.imageObject = data.fellowTran.ATTACHMENT
      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })
      this.imageObject = []
      this.selectedImgArrayDetails = []

      for (const [key, value] of Object.entries(data.proposalAttachment)) {

        let selectedObj = {};
        let id = data.proposalAttachment[key].DOC_CODE;
        selectedObj[id] = withFileToken(environment.base_url + '/' + data.fellowTran[0].ATTACH_PATH);
        this.selectedImagePreview = selectedObj[id];
        this.imageObject.push(selectedObj)
        this.selectedImgArrayDetails.push(selectedObj);
      }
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


  // for navigate form to pending approval
  Back() {
    this.router.navigate(['/sixMonthlyReport/prepareSixMonthReport']);
  }

}
