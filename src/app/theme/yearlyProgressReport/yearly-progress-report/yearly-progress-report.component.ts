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
// // Service File For Handling CRUD Operation
import { YearlyProgressReportService } from './yearly-progress-report.service'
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
import { withFileToken } from 'src/app/shared/file-url';
// For fetching values from backend
interface YEARLYPROGRESSCOMP {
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
  uticertificate: string;
  statexpenditure: string;
  progrepo: string;
  expenditureamt: string;
}
@Component({
  selector: 'app-yearly-progress-report',
  templateUrl: './yearly-progress-report.component.html',
  styleUrls: ['./yearly-progress-report.component.scss']
})
export class YearlyProgressReportComponent implements OnInit {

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
  projectYears = [
    { id: 1, name: '1st Year (१ ले वर्ष)' },
    { id: 2, name: '2nd Year (२ रे वर्ष)' }
  ];
  selectedProjectYear: number = 1;
  existingYearlyReports: any[] = [];
  constructor(
    private http: HttpClient,
    private _YearlyProgressReportService: YearlyProgressReportService,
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

    this.maxDate = new Date();
    this.minDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());

    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
  }
  ngOnInit(): void {
    this.createForm();

    if (this.id !== undefined) {
      this.editClickHandler(this.id);
    } else if (this.childMessage != undefined) {
      this.editClickHandler(this.childMessage);
      this.resetForm();
    }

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
      finanaceYear: [this.financeYear],
      projectYear: [this.selectedProjectYear || 1]
    });
  }

  // for counter 1 to 100
  counter(i: number) {
    return new Array(i);
  }

  // Method to insert data into database through NestJS
  submit(event: Event) {
    event.preventDefault();
    this.formSubmitted = true;
    const data: any = localStorage.getItem('user');
    const result = JSON.parse(data);
    if (this.angForm.valid) {
      const formVal = this.angForm.getRawValue();
      const dataToSend = {
        TRAN_NO: this.updateID,
        FINANCIAL_YEAR: formVal.finanaceYear || this.financeYear,
        PROJECT_YEAR: Number(formVal.projectYear || this.selectedProjectYear || 1),
        USER: result?.USERNAME || 'USER',
        Document: this.imageObject
      };

      this._YearlyProgressReportService.postData(dataToSend).subscribe({
        next: (response) => {
          Swal.fire('Success!', 'Data added successfully!', 'success');
          this.router.navigate(['/yearlyProgressReport/prepareYearlyProgressReport']);
          this.formSubmitted = false;
          this.resetForm();
        },
        error: (error) => {
          if (error.status === 500) {
            Swal.fire({
              text: 'Server error (500): Something went wrong!',
              icon: 'error'
            });
          } else if (error.status === 404) {
            Swal.fire({
              text: 'Failed to load resource: the server responded with 404 (Not Found)',
              icon: 'error'
            });
          } else {
            console.error('Error:', error);
          }
        }
      });
    }
  }

  editClickHandler(TRAN_NO) {
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
      if (!data) return;
      this.showButton = true;
      this.backButton = true;
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.UpdateButton = false;
      } else {
        this.UpdateButton = true;
      }
      this.updateID = data.TRAN_NO;
      this.existingYearlyReports = data.yearReportTran || [];
      const suggestedYear = this.existingYearlyReports.length >= 1 && Number(data.PROJECT_PERIOD || 12) > 12 ? 2 : 1;
      this.selectedProjectYear = suggestedYear;
      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,
        'projectYear': suggestedYear,
      })
      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })
      this.imageObject = []
      this.selectedImgArrayDetails = []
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
    this._YearlyProgressReportService.updateData(data).subscribe(() => {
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
    let file = inputEl?.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      Swal.fire('फाइल मर्यादा ओलांडली!', 'निवडलेली फाइल १० MB पेक्षा मोठी आहे. कृपया १० MB पर्यंतची फाइल निवडा.', 'warning');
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
        this._YearlyProgressReportService.deleteData(id).subscribe(data1 => {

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
    this.router.navigate(['/yearlyProgressReport/prepareYearlyProgressReport']);
  }

  clickme() {
    this.router.navigateByUrl("/utility/sectionLetter/" + this.id);
  }
  clickme1() {
    this.router.navigateByUrl("/utility/statementOfExpenditure/" + this.id);
  }

}
