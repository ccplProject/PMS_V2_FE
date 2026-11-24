import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
import { first } from 'rxjs/operators';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { allowanceDropdownService } from "../../../shared/Dropdown/allowance.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
// // Service File For Handling CRUD Operation
import { FinalProjectCompletionReportService } from './final-project-completion-report.service'

import { withFileToken } from 'src/app/shared/file-url';
// For fetching values from backend
interface ENDORSENTRANSFER {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  cost: string;
  uploadSynopsis: string;
  consentletter: string;
  endorsementletter: string;
  forwardingletter: string;
  UploadEndorsementLetter: string;
}
@Component({
  selector: 'app-final-project-completion-report',
  templateUrl: './final-project-completion-report.component.html',
  styleUrls: ['./final-project-completion-report.component.scss']
})
export class FinalProjectCompletionReportComponent implements OnInit {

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
  selectedImagePreview1: string = "";
  selectedImagePreview: string = "";
  UpdateButton: boolean = false
  backButton: boolean = false
  id: any;
  // variable for date

  documentMaster = []
  isImgPreview: boolean = false
  documentMaster1 = []
  urlMap: SafeResourceUrl
  datemax: string;
  imageObject = new Array();
  selectedImgArrayDetails = [];
  @Input() childMessage: string;
  selectedDuration: number;

  myDiv: any;
  ProposalData: any;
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

  title = 'newDoc';
  letdata: any;
  constructor(
    private http: HttpClient,
    private _finalReport: FinalProjectCompletionReportService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    private _newProposal: NewProposalService,
    public sanitizer: DomSanitizer,
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public _allowanceDropdown: allowanceDropdownService,
    public _documentDropdown: DocumentDropdownService,
    public router: Router,
  ) {
    this.http.get('http://localhost:3000/fileData', { responseType: 'text' }).subscribe(data => {
      this.letdata = data;
    })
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
      this.resetForm();
    }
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
        if (element.name == 8) {
          this.documentMaster1.push(element);
        }
      })
      this.documentMaster = this.documentMaster1;
    });
  }

  financeYear
  // Method to handle validation of form
  createForm() {

    let finYear
    var sysDate = new Date()
    var year = sysDate.getFullYear();
    var month = new Date().getMonth();
    month > 2 ? finYear = year : finYear = year - 1
    let yr = finYear + 1
    this.financeYear = finYear + '-' + yr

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
      uticertificate: [""],
      statexpenditure: [""],
      progrepo: [""],
      expenditureamt: [""],
      finanaceYear: [this.financeYear]
    });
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
    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        'TRAN_NO': this.updateID,
        'FINANCIAL_YEAR': formVal.FINANCIAL_YEAR,
        'USER': result.USERNAME,
        'Document': this.imageObject
      };
      this._finalReport.postData(dataToSend).subscribe(data1 => {
        this.router.navigate(['/finalProjectReport/prepareProjectCompletionReport']);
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
  }
  editClickHandler(TRAN_NO) {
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
      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,
      })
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
    this._finalReport.updateData(data).subscribe(() => {
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.showButton = true;
      this.updateShow = false;
      this.newbtnShow = false;

      this.resetForm();
    })
  }

  fileChangeEvent(event: Event, id, valueid) {

    let result
    let arr = [];
    let me = this;
    let obj = {};
    let selectedObj = {};
    const inputEl = event.target as HTMLInputElement;
    let file = inputEl?.files ? inputEl.files[0] : null;
    if (!file) {
      return;
    }

    const maxSizeBytes = 10 * 1024 * 1024; // 10 MB limit
    if (file.size > maxSizeBytes) {
      Swal.fire({
        title: 'फाइल मर्यादा ओलांडली!',
        text: 'निवडलेली फाइल १० MB पेक्षा मोठी आहे (' + (file.size / (1024 * 1024)).toFixed(2) + ' MB). कृपया १० MB च्या मर्यादेतील फाइल निवडा.',
        icon: 'warning',
        confirmButtonText: 'ठीक आहे'
      });
      inputEl.value = '';
      return;
    }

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
        this._finalReport.deleteData(id).subscribe(data1 => {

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

  // for navigate form to pending approval
  Back() {
    this.router.navigate(['/finalProjectReport/prepareProjectCompletionReport']);
  }

}
