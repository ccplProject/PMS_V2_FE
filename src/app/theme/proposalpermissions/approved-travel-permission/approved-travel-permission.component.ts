import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { ApprovedTravelPermissionService } from './approved-travel-permission.service'
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import moment from 'moment';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { RequestTravelPermissionService } from '../request-travel-permission/request-travel-permission.service';
import { withFileToken } from 'src/app/shared/file-url';
import { resolveBudgetSummary } from 'src/app/shared/project-lock.util';
import { flowSuccess, MENU } from 'src/app/shared/flow-message';
// For fetching values from backend
interface ENDORSENTRANSFER {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  proposedAmt: string;
  BudgetHead: string;
  SanctionedAmount: string;
  ReceivedAmount: string;
  ExpenditureDone: string;
  UsableBalance: string;
  startTravelPlan: string;
  EndTravelPlan: string;
  Local: string;
  ApproxExp: string;
  StartDate: string;
  EndDate: string;
  Comment: string;
  attachletter: string;
  Date: string;
  startTravelPlanb: string;
  Localb: string;
  expenditure: string;
  StartDateb: string;
  dateb: string;
  EndDateb: string;
  Commentb: string;
  attachbill: string;

}
@Component({
  selector: 'app-approved-travel-permission',
  templateUrl: './approved-travel-permission.component.html',
  styleUrls: ['./approved-travel-permission.component.scss']
})
export class ApprovedTravelPermissionComponent implements OnInit {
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
  showbtn: boolean = true;
  updateshowbtn: boolean = false;
  nomineeTrue: boolean;
  editbutton: boolean
  //variable to get Id to update
  updateID: number = 0;
asactualTravel: any;

  // for table grid
  multitravel = [];

  //  for static ng select
  selectedType: number;
  selectedHead: number;
  selectedSubHead: number;
  selectequimentQty: number;
  selectedCar: number;
  selectfundingagency: number;
  selectschemename: number;
  selectdepartname: number;
  selectbankdetail: number;
  selectprojincharge: number;
  selectmodepurchase: number;

  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },

  ];
  showFields: boolean = false;
  nomineeID: any;
  nomineeIndex: any;
  // for date control
  maxDate: Date;
  minDate: Date;
  bsValue
  disabledate
  // variable for date
  datemax: string;
  isShowntable: boolean = true; // show by default
  isShownform: boolean = false; // hidden by default
  ngTravel; // hidden by default
  // datatable variables
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  showImage: boolean;
  // isCarform
  isCarform: boolean = false; // hidden by default
  //dropdown ngModel variables
  ngduration: any = null
  ngDepartment: any = null
  ngschemename: any = null
  ngfundAgency: any = null
  ngselectHead: any = null
  ngselectSubHead: any = null
  documentUrl = this.url + '/'

  fundAgencyname: any[];
  duration: any[];
  departmentname: any[];
  schemename: any[];
  selectHead: any[];
  selectSubHead: any[];
  selectedmode
  documentMaster1 = []
  documentMaster = []
  id
  priority
  modeoftravel = [
    { id: 1, name: "TRAVEL_MODE_ID" },
    { id: 2, name: "Bus" },
    { id: 3, name: "Car(Owned)" },
    { id: 4, name: "Car(Hired)" },
    { id: 5, name: "Train" },
    { id: 6, name: "Air" },
  ];
  constructor(
    private http: HttpClient,
    private _RequestTravelPermissionService: RequestTravelPermissionService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    // for dropdown
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public sanitizer: DomSanitizer,
    public _documentDropdown: DocumentDropdownService,
    public _approvedTravelPermission: ApprovedTravelPermissionService,
    private _newProposal: NewProposalService,
    public router: Router,

  ) {


    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
    this.minDate = new Date();
    // this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());
    // this.maxDate = new Date();
    // this.maxDate.setDate(this.maxDate.getDate());
    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
    if (this.id == undefined) {
      this.showFields = false
    } else {
      this.showFields = true
      this.editClickHandler(this.id)
    }
    // this.viewClickHandler(this.id)
  }
  ngOnInit(): void {
    this.createForm();

    this.runTimer();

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
    this._RequestTravelPermissionService.getTravel().pipe(first()).subscribe((data) => {
      this.modeoftravel = data;
    });

    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {


      data.forEach(element => {

        if (element.name == 4) {
          this.documentMaster1.push(element);
        }
        // this.documentMaster.push()
      })

      this.documentMaster = this.documentMaster1;
    });

  }

  getcode(event) {
    this._SelectSubHeadDropdown.getselectSubHeadList(event.value).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
    });
  }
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
    this.isShowntable = !this.isShowntable;
    this.isShownform = !this.isShownform;

  }
  Back() {
    this.router.navigateByUrl("/proposalpermissions/travelExpenseApprovalAccounts");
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
      BudgetHead: [""],
      SanctionedAmount: [""],
      ReceivedAmount: [""],
      ExpenditureDone: [""],
      UsableBalance: [""],
      TRAVEL_FROM: [""],
      TRAVEL_TO: [""],
      TRAVEL_MODE_ID: [""],
      APPROX_EXPENDITURE: [""],
      TRAVEL_START_DATE: [""],
      TRAVEL_END_DATE: [""],
      COMMENT: [""],
      attachletter: [""],
      TravelPurpose: [""],
      TRAVEL_PLAN_NAME: [""],
      FINANCE_USER_COMMENT: [""],
      travelName: [""],
      usablebalance: [""],
      expenditure: [""],
      receivedamt: [""],
      sanctionamt: [""],
      budgetHead: [""],
      ACTUAL_EXPENDITURE: [""],
      HOD_COMMENT: [""],
    });
  }
  UpdateButton: boolean = false
  // Method to insert data into database through NestJS
  submit(event) {
    event.preventDefault();
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let date = new Date()

    const dataToSend = {
      TRAN_NO: this.updateID,
      array: this.multitravel,
      USER_NAME: result.USERNAME,
      'EMP_CODE': result.EMP_CODE,
      'TRAVEL_PLAN_NAME': formVal.TRAVEL_PLAN_NAME,
      'TRAVEL_PERMISSION_ID': this.id,
      'ITEM_TYPE': 'Recurring',
      'ITEM_HEAD_CODE': 3,
      'ITEM_SUB_HEAD_CODE': 5,
      'DATE': moment(date).format('DD/MM/YYYY')
    }

    this._RequestTravelPermissionService.postData1(dataToSend).subscribe(data1 => {
      flowSuccess('PI ने प्रत्यक्ष खर्चाची बिले सबमिट केली', `आता हे <b>HOD</b> कडे गेले आहे. त्यांना ते ${MENU.travelBills} मेन्यूमध्ये दिसेल. HOD नंतर ते <b>Finance (pgbills)</b> कडे पाठवतील.`);
      this.router.navigateByUrl("/proposalpermissions/travelExpenseApprovalAccounts");
      this.formSubmitted = false;
    });

    this.resetForm();
    // this.ngduration = null
  }

  // OLD (called the proposal-edit API /proposal/update, which needs delgriddata -> "delgriddata is not iterable"):
  // update($event) {
  //   let data1: any = localStorage.getItem('user');
  //   let result = JSON.parse(data1);
  //   let data = this.angForm.value;
  //   data['TRAN_NO'] = this.id,
  //     data['TravelData'] = this.multitravel,
  //     data['USER_NAME'] = result.USERNAME,
  //     data['EMP_CODE'] = result.EMP_CODE,
  //     this._newProposal.updateData(data).subscribe(() => {
  //       this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");
  //       Swal.fire('Success!', 'Record Updated Successfully !', 'success');
  //       this.showButton = true;
  //       this.updateShow = false;
  //       this.newbtnShow = false;
  //       this.resetForm();
  //     })
  // }
  // NEW: sends the actual travel expenses to the travel API that updates the existing actual rows (same payload as submit())
  update($event) {
    $event?.preventDefault?.();
    this.formSubmitted = true;
    const formVal = this.angForm.value;
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    const dataToSend = {
      TRAN_NO: this.updateID,
      array: this.multitravel,
      USER_NAME: result.USERNAME,
      'EMP_CODE': result.EMP_CODE,
      'TRAVEL_PLAN_NAME': formVal.TRAVEL_PLAN_NAME,
      'TRAVEL_PERMISSION_ID': this.id,
      'ITEM_TYPE': 'Recurring',
      'ITEM_HEAD_CODE': 3,
      'ITEM_SUB_HEAD_CODE': 5,
      'DATE': moment(new Date()).format('DD/MM/YYYY')
    };
    this._RequestTravelPermissionService.updateEstimate(dataToSend).subscribe(() => {
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.router.navigateByUrl("/proposalpermissions/travelExpenseApprovalAccounts");
      this.formSubmitted = false;
    });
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
    this._RequestTravelPermissionService.updateData(data).subscribe(() => {
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.showButton = true;
      this.updateShow = false;
      this.newbtnShow = false;

      this.resetForm();
    })
  }

  AddDatatravel() {
    const formVal = this.angForm.value;
    let date
    let date1


    let amount = (Number(this.angForm.controls['ACTUAL_EXPENDITURE'].value)).toFixed(2)
    var object = {
      TRAVEL_FROM: formVal.TRAVEL_FROM,
      TRAVEL_TO: formVal.TRAVEL_TO,
      TRAVEL_MODE_ID: formVal.TRAVEL_MODE_ID.CODE,
      TRAVEL_MODE_NAME: formVal.TRAVEL_MODE_ID.NAME,
      ACTUAL_EXPENDITURE: amount,
      TRAVEL_START_DATE: (formVal.TRAVEL_START_DATE == '' || formVal.TRAVEL_START_DATE == 'Invalid date' || formVal.TRAVEL_START_DATE == undefined) ? date = '' : date = moment(formVal.TRAVEL_START_DATE).format('DD/MM/YYYY'),
      TRAVEL_END_DATE: (formVal.TRAVEL_END_DATE == '' || formVal.TRAVEL_END_DATE == 'Invalid date' || formVal.TRAVEL_END_DATE == undefined) ? date1 = '' : date1 = moment(formVal.TRAVEL_END_DATE).format('DD/MM/YYYY'),
      COMMENT: formVal.COMMENT,
      Document: this.imageObject1,
      CODE: this.CODE
    };

    console.log("Object " , object)
    // this.multitravel.push(object);
    if (formVal.TRAVEL_FROM == "" || formVal.TRAVEL_FROM == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Start Travel Plan", "info");
    }
    else if (formVal.TRAVEL_TO == "" || formVal.TRAVEL_TO == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for End Travel Plan", "info");
    }
    else if (formVal.TRAVEL_MODE_ID == "" || formVal.TRAVEL_MODE_ID == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Mode of Travelling", "info");
    }
    else if (formVal.ACTUAL_EXPENDITURE == "" || formVal.ACTUAL_EXPENDITURE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for  Approx Expenditure", "info");
    } else if (formVal.TRAVEL_START_DATE == "" || formVal.TRAVEL_START_DATE == null || formVal.TRAVEL_START_DATE == undefined) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Start Date", "info");
    } else if (formVal.TRAVEL_END_DATE == "" || formVal.TRAVEL_END_DATE == null || formVal.TRAVEL_END_DATE == undefined) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for End Date", "info");
    }
    else {
      this.multitravel.push(object);
    }
    this.resettravel();
  }

  edittravel(id) {
    this.nomineeIndex = id;
    this.nomineeID = this.multitravel[id].CODE;
    this.nomineeTrue = true;
    this.showbtn = false;
    this.editbutton = true;
    this.updateshowbtn = true;
    this.ngTravel = this.multitravel[id].TRAVEL_MODE_ID
    this.angForm.patchValue({
      TRAVEL_FROM: this.multitravel[id].TRAVEL_FROM,
      TRAVEL_TO: this.multitravel[id].TRAVEL_TO,
      TRAVEL_MODE_ID: this.multitravel[id].TRAVEL_MODE_NAME,
      APPROX_EXPENDITURE: this.multitravel[id].APPROX_EXPENDITURE,
      TRAVEL_START_DATE: this.multitravel[id].TRAVEL_START_DATE,
      TRAVEL_END_DATE: this.multitravel[id].TRAVEL_END_DATE,
      COMMENT: this.multitravel[id].COMMENT,
      Document: this.multitravel[id].Document,
    });
  }

  updateDatatravel() {
    let date
    let date1
    let index = this.nomineeIndex;
    this.showbtn = false;
    this.updateshowbtn = true;
    // this.updateshowbtn = true;
    const formVal = this.angForm.value;
    let amount = (Number(this.angForm.controls['ACTUAL_EXPENDITURE'].value)).toFixed(2)
    var object = {
      TRAVEL_FROM: formVal.TRAVEL_FROM,
      TRAVEL_TO: formVal.TRAVEL_TO,
      TRAVEL_MODE_ID: formVal.TRAVEL_MODE_ID.CODE,
      TRAVEL_MODE_NAME: formVal.TRAVEL_MODE_ID.NAME,
      ACTUAL_EXPENDITURE: amount,
      TRAVEL_START_DATE: (formVal.TRAVEL_START_DATE == '' || formVal.TRAVEL_START_DATE == 'Invalid date' || formVal.TRAVEL_START_DATE == undefined) ? date = '' : date = moment(formVal.TRAVEL_START_DATE).format('DD/MM/YYYY'),
      TRAVEL_END_DATE: (formVal.TRAVEL_END_DATE == '' || formVal.TRAVEL_END_DATE == 'Invalid date' || formVal.TRAVEL_END_DATE == undefined) ? date1 = '' : date1 = moment(formVal.TRAVEL_END_DATE).format('DD/MM/YYYY'), COMMENT: formVal.COMMENT,
      Document: this.imageObject,
      id: this.nomineeID,
      CODE: this.CODE
    }
    this.multitravel[index] = object;
    this.resettravel();
    this.showbtn = true;
    this.updateshowbtn = false;
  }

  deltravel(id) {
    this.multitravel.splice(id, 1)
  }

  resettravel() {
    this.angForm.controls['TRAVEL_FROM'].reset();
    this.angForm.controls['TRAVEL_TO'].reset();
    this.angForm.controls['TRAVEL_MODE_ID'].reset();
    this.angForm.controls['APPROX_EXPENDITURE'].reset();
    this.angForm.controls['TRAVEL_START_DATE'].reset();
    this.angForm.controls['TRAVEL_END_DATE'].reset();
    this.angForm.controls['COMMENT'].reset();
    this.angForm.controls['attachletter'].reset();
    (document.getElementById("uploadSynopsis") as HTMLInputElement).value = "";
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
        this._RequestTravelPermissionService.deleteData(id).subscribe(data1 => {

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

  // // Method for add decimal point and INR symbol
  // decimalAllContent($event) {
  //   let value = Number($event.target.value);
  //   let data = value.toFixed(2);
  //   $event.target.value = data;
  // }
  // Reset Function
  resetForm() {
    this.createForm();
    this.formSubmitted = false;
    // this.selectedDuration=null;
    this.showPdf = false
    this.showImage = false
    this.showExcel = false
    this.showWord = false
    this.showOther = false
    this.ngduration = null
    this.ngDepartment = null
    this.ngschemename = null
    this.ngfundAgency = null
    this.ngduration = null
    this.ngselectHead = null
    this.ngselectSubHead = null
    this.ngduration = null
    this.ngTravel = null
    this.angForm.controls["department"].reset();
    this.angForm.controls["schemeName"].reset();
    this.angForm.controls["fundAgency"].reset();
    this.angForm.controls["duration"].reset();
    // this.child.resetForm();
  }

  ngAfterViewInit(): void {
    // this.myInputField.nativeElement.focus();
  }

  // program to get the file icon preview
  url1: any
  showPdf: boolean = false
  showExcel: boolean = false
  showWord: boolean = false
  showOther: boolean = false
  synopsis: any


  counter(i: number) {
    return new Array(i);
  }
  selectedDuration
  getDuration(event) {
    if (this.angForm.controls["department"] != null) {
      this.formSubmitted = false;
    }
    this.selectedDuration = event.$ngOptionLabel
  }

  // method for open car mode
  carmode($event) {
    this.isCarform = true
  }

  imageObject = new Array();
  imageObject1 = new Array();
  selectedImgArrayDetails = [];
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
        text: 'निवडलेली बिल/कागदपत्र फाइल १० MB पेक्षा मोठी आहे (' + (file.size / (1024 * 1024)).toFixed(2) + ' MB). कृपया १० MB पेक्षा कमी आकाराची फाइल निवडा.',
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
    for (let element of this.imageObject1) {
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
      this.imageObject1.push(obj);
      this.selectedImgArrayDetails.push(selectedObj);
    }

  }
  urlMap: SafeResourceUrl
  isImgPreview: boolean = false
  selectedImagePreview: string = "";

  // viewImagePreview(ele, id) {

  //   for (const [key, value] of Object.entries(this.selectedImgArrayDetails)) {
  //     let jsonObj = value;
  //     Object.keys(jsonObj).forEach(key => {

  //       if (id == key) {
  //         this.isImgPreview = true
  //         this.selectedImagePreview = jsonObj[key];
  //         this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedImagePreview);
  //         throw 'Break';
  //       }
  //       else {
  //         this.isImgPreview = false
  //         this.selectedImagePreview = ''
  //       }
  //     });
  //   }
  // }

  viewImagePreview(ele: any, id: any) {
    console.log("id", id)
    for (const [key, value] of Object.entries(this.selectedImgArrayDetails)) {

      const jsonObj: any = value;

      for (const objKey of Object.keys(jsonObj)) {

        if (id == objKey) {

          this.isImgPreview = true;
          this.selectedImagePreview = jsonObj[objKey];

          try {

            // Base64 PDF -> Blob
            const base64Data = this.selectedImagePreview.split(',')[1];

            const byteCharacters = atob(base64Data);
            const byteNumbers = new Array(byteCharacters.length);

            for (let i = 0; i < byteCharacters.length; i++) {
              byteNumbers[i] = byteCharacters.charCodeAt(i);
            }

            const byteArray = new Uint8Array(byteNumbers);

            const blob = new Blob(
              [byteArray],
              { type: 'application/pdf' }
            );

            const blobUrl = URL.createObjectURL(blob);

            this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);

            console.log('Blob URL : ', blobUrl);

          } catch (error) {
            console.error('PDF Preview Error : ', error);
            this.isImgPreview = false;
          }

          return;
        }
      }
    }

    this.isImgPreview = false;
    this.selectedImagePreview = '';
  }

  backButton: boolean = false
  multitravel1 = []
  CODE
  travelId
  temexp
  tempusebal
  tempres
  tranamecode
  temtran_no
  AddDate
  financeData: boolean = false
  checkdata = []
  editClickHandler(CODE) {
    this._RequestTravelPermissionService.gettraveldata(Number(CODE)).subscribe(data1 => {

      this._newProposal.getFormData(data1[0].TRAN_NO).subscribe(data => {

        this.checkdata = data
        this.ngDepartment = data.DEPT_CODE
        this.ngschemename = data.SCHEME_CODE
        this.ngfundAgency = data.AGENCY_CODE


        this.selectedDuration = data.PROJECT_PERIOD
        this.angForm.patchValue({
          'name': data.SHORT_NAME,
          'department': data.DEPT_CODE,
          'schemeName': data.SCHEME_CODE,
          'projectTitle': data.PROJECT_NAME,
          'fundAgency': data.AGENCY_CODE,
          'duration': data.PROJECT_PERIOD,
          'proposedAmt': data.TRAN_AMOUNT,
          'travelName': data1[0].TRAVEL_PLAN_NAME,
        })


        this._RequestTravelPermissionService.getFormData1(Number(CODE)).subscribe(result => {
          if (result.length != 0) {
            result.forEach(element => {
              if (element.IS_APPROVED_FINANCE == 1) {
                this.UpdateButton = false;
                this.showButton = false;
                this.backButton = false;
                this.financeData = false;
              } else {
                this.UpdateButton = true;
                this.showButton = false;
                this.backButton = true;
                this.financeData = true;

              }

            });
          } else {
            this.showButton = true;
            this.backButton = true;
          }


        })


        this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');


        // if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        //   this.UpdateButton = false;

        // } else {
        //   this.UpdateButton = true;
        // }

        this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data1) => {
          this.selectHead = data;
          console.log("data1", data1)
          data1.forEach(element => {
            if (element.value == 3) {
              this.travelId = element.value
            }
          });
          const travelSummary = resolveBudgetSummary(data, this.travelId || 3);
          this.angForm.patchValue({
            'budgetHead': travelSummary.budgetHead,
            'sanctionamt': travelSummary.sanctionedAmount.toFixed(2),
            'receivedamt': travelSummary.receivedAmount.toFixed(2)
          });

          this._RequestTravelPermissionService.getFormData(data.TRAN_NO).subscribe(requestAll => {
            // NEW: once year 1 is closed the carry-forward already holds "year-1 sanction - year-1 spending" and the sanctioned amount shown
            // here is the year-2 amount, so only the year-2 requests are counted against it (year 1's 15,000 + this year's 25,000 = 40,000
            // was compared with 35,000 and showed -5,000).
            const hasStoredCarry = (Array.isArray(data.SanctionBudgetTran) ? data.SanctionBudgetTran : []).some((r: any) => Number(r.ITEM_HEAD_CODE) === Number(this.travelId || 3) && Number(r.CARRY_FORWARD) > 0);
            const request = (Array.isArray(requestAll) && hasStoredCarry) ? requestAll.filter((el: any) => Number(el.PROJECT_YEAR || 1) >= 2) : requestAll;

            if (request?.length != 0) {
              let result1 = 0
              this._RequestTravelPermissionService.getFormData1(Number(CODE)).subscribe(result => {
                if (result.length != 0) {
                  request.forEach(element => {
                    if (result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])) {
                      let id = result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])
                      result1 = Number(id.ACTUAL_EXPENDITURE) + result1
                      this.tempres = result1
                    } else {
                      result1 = Number(element.APPROX_EXPENDITURE) + result1
                      this.tempres = result1
                    }
                  });
                  let sanction = Number(this.angForm.controls['sanctionamt'].value)
                  let received = Number(this.angForm.controls['receivedamt'].value)
                  this.tempusebal = received - this.tempres
                  this.angForm.patchValue({
                    // 'expenditure': this.tempres,
                    'expenditure': this.tempres,
                    'usablebalance': this.tempusebal
                  })
                } else {
                  request.forEach(element => {
                    this._RequestTravelPermissionService.getFormData1(Number(element.TRAVEL_NAME_CODE)).subscribe(result => {
                      if (result.length != 0) {
                        if (result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])) {
                          let id = result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])
                          result1 = Number(id.ACTUAL_EXPENDITURE) + result1
                          this.tempres = result1
                        }
                      } else {
                        result1 = Number(element.APPROX_EXPENDITURE) + result1
                        this.tempres = result1
                      }
                      let sanction = Number(this.angForm.controls['sanctionamt'].value)
                      let received = Number(this.angForm.controls['receivedamt'].value)
                      this.tempusebal = received - this.tempres
                      this.angForm.patchValue({
                        'expenditure': this.tempres,
                        'usablebalance': this.tempusebal
                      })
                    })
                  });
                  let sanction = Number(this.angForm.controls['sanctionamt'].value)
                  let received = Number(this.angForm.controls['receivedamt'].value)
                  this.tempusebal = received - this.tempres
                  this.angForm.patchValue({
                    'expenditure': this.tempres,
                    'usablebalance': this.tempusebal
                  })
                }
              })

              this.temexp
              this.tempusebal
            } else {
              let temp = this.angForm.controls['receivedamt'].value
              this.angForm.patchValue({
                'expenditure': '0.00',
                'usablebalance': temp
              })
            }

          })
        });
        let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
        this.angForm.patchValue({
          'proposedAmt': amount
        })

        this.updateID = data.TRAN_NO;
        // this.griddata = data.proposedBudget
        // this.ngfundAgency = data.funAjency.CODE

        this.multitravel1 = data1[0].travelName
        this.multitravel = data1[0].travelPermission

        this._approvedTravelPermission.getasactualtravelAttach().subscribe(data => {
        this.asactualTravel = data;
      
        console.log("asactualTravel", this.asactualTravel)
        })


        
        this.CODE = data.travelTran[0].CODE

        // let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
        // this.angForm.patchValue({
        //   'proposedAmt': amount
        // })
        this.imageObject = []
        this.selectedImgArrayDetails = []

        for (const [key, value] of Object.entries(data.proposalAttachment)) {

          let selectedObj = {};
          let id = data.proposalAttachment[key].DOC_CODE;
          selectedObj[id] = withFileToken(environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH);
          this.selectedImagePreview = selectedObj[id];
          this.imageObject.push(selectedObj)
          this.selectedImgArrayDetails.push(selectedObj);
        }
      })
    })
  }


getAttachPath(tranNo: any) {
  debugger
  const attachment = this.asactualTravel.find(
    x => x.A_TRAN_NO === tranNo
  );

  return attachment ? attachment.A_ATTACH_PATH : '';
}

  tempresult
  checkamt($event) {
    let value = Number($event.target.value);
    // let value = Number(this.angForm.controls['APPROX_EXPENDITURE'].value)
    let temp = Number(this.angForm.controls['receivedamt'].value)
    let temp1 = Number(this.angForm.controls['usablebalance'].value)
    let expenditureamt = Number(this.angForm.controls['expenditure'].value)
    let result = 0
    if (expenditureamt == 0) {
      if (this.multitravel?.length != 0) {
        result = this.tempresult - value
        if (result < 0) {
          Swal.fire('Info', 'Your Have Rich Your Maximun Balance Limit,You Available Balance Is Rs. ' + this.tempresult + '.00 ', 'info')
          // this.resettravel();
          this.angForm.controls['ACTUAL_EXPENDITURE'].reset()
        } else {
          this.tempresult = result
        }
      } else {
        result = temp - value
        this.tempresult = result
      }
    } else {
      if (this.multitravel?.length != 0) {
        result = this.tempresult - value
        if (result < 0) {
          Swal.fire('Info', 'Your Have Rich Your Maximun Balance Limit,You Available Balance Is Rs. ' + this.tempresult + '.00 ', 'info')
          this.angForm.controls['ACTUAL_EXPENDITURE'].reset()
        } else {
          this.tempresult = result
        }
      } else {
        result = temp1 - value
        if (result < 0) {
          Swal.fire('Info', 'Your Have Rich Your Maximun Balance Limit,You Available Balance Is Rs. ' + this.tempresult + '.00 ', 'info')
          this.angForm.controls['ACTUAL_EXPENDITURE'].reset()
        } else {
          this.tempresult = result
        }
        // this.tempresult = result
      }
    }

  }

  viewImagePreviewdata(ele, CODE) {
    debugger
        console.log("viewImagePreviewdata", CODE)

    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

  viewImagePreviewdata1(ele, CODE) {
    debugger
    console.log("viewImagePreviewdata1", CODE)
    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }


  back() {
    this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");
  }

  approve() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      FINANCE_USER_COMMENT: formVal.FINANCE_USER_COMMENT,
      USER_NAME: result.USERNAME,
      USER_CODE: result.EMP_CODE,
      value: this.multitravel
    }

    // Swal.fire('Success!', 'Success !', 'success');
    // Swal.fire("info","Work in progress!!","info");
    if (dataToSend.FINANCE_USER_COMMENT == '' || dataToSend.FINANCE_USER_COMMENT == undefined || dataToSend.FINANCE_USER_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._approvedTravelPermission.approveFinance(dataToSend).subscribe(data1 => {
        flowSuccess('Finance ने actual खर्च मंजूर केला', `या प्रवासाची प्रक्रिया पूर्ण झाली.`);
        this.router.navigateByUrl("/proposalpermissions/travelExpenseApprovalAccounts");

        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: '',
              text: "Server connection issue",

              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            })
          }
          else if (error.error.statusCode == 404) {

          }
          else {
            console.log(error)
          }

        })
    }
    // Swal.fire("info", "Work in progress!!", "info");
  }
  // method for reject
  reject() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      FINANCE_USER_COMMENT: formVal.FINANCE_USER_COMMENT,
      USER_NAME: result.USERNAME,
      USER_CODE: result.EMP_CODE,
      value: this.multitravel

    }
    if (dataToSend.FINANCE_USER_COMMENT == '' || dataToSend.FINANCE_USER_COMMENT == undefined || dataToSend.FINANCE_USER_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._approvedTravelPermission.rejectFinance(dataToSend).subscribe(data1 => {
        flowSuccess('Finance ने actual खर्च नाकारला', `ही नोंद PI कडे परत आहे. PI ने ${MENU.travelBills} मेन्यूमध्ये ती पाहून दुरुस्त करावी.`);
        this.router.navigateByUrl("/proposalpermissions/travelExpenseApprovalAccounts");

        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: '',
              text: "Server connection issue",

              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            })
          }
          else if (error.error.statusCode == 404) {

          }
          else {
            console.log(error)
          }

        })
    }

  }
  approveHod() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      HOD_APPROVAL: 1,
      HOD_COMMENT: formVal.HOD_COMMENT,
      USER_NAME: result.USERNAME,
      USER_CODE: result.EMP_CODE,
      value: this.multitravel
    }

    // Swal.fire('Success!', 'Success !', 'success');
    // Swal.fire("info","Work in progress!!","info");

    this._approvedTravelPermission.approveHod(dataToSend).subscribe(data1 => {
      flowSuccess('HOD ने actual खर्च मंजूर केला', `आता हे <b>Finance (pgbills)</b> कडे गेले आहे. त्यांना ते ${MENU.travelBills} मेन्यूमध्ये दिसेल.`);
      this.router.navigateByUrl("/proposalpermissions/travelExpenseApprovalAccounts");

      this.formSubmitted = false;

    },
      error => {

        if (error.error.statusCode == 500) {
          Swal.fire({
            title: '',
            text: "Server connection issue",

            icon: 'error',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
        }
        else if (error.error.statusCode == 404) {

        }
        else {
          console.log(error)
        }

      })

    // Swal.fire("info", "Work in progress!!", "info");
  }
  // method for reject
  rejectHod() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      HOD_APPROVAL: 2,
      HOD_COMMENT: formVal.HOD_COMMENT,
      USER_NAME: result.USERNAME,
      USER_CODE: result.EMP_CODE,
      value: this.multitravel

    }

    this._approvedTravelPermission.approveHod(dataToSend).subscribe(data1 => {
      flowSuccess('HOD ने actual खर्च नाकारला', `ही नोंद PI कडे परत आहे. PI ने ${MENU.travelBills} मेन्यूमध्ये ती पाहून दुरुस्त करावी.`);
      this.router.navigateByUrl("/proposalpermissions/travelExpenseApprovalAccounts");

      this.formSubmitted = false;

    },
      error => {

        if (error.error.statusCode == 500) {
          Swal.fire({
            title: '',
            text: "Server connection issue",

            icon: 'error',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
        }
        else if (error.error.statusCode == 404) {

        }
        else {
          console.log(error)
        }

      })
  }

  onValueChange(value: Date): void {
    let data = value;
    var year = data.getFullYear();
    var month = new Date(data).getMonth();
    var day = new Date(data).getDate();
    var exe_day = month + 3
    var nextDate = new Date(year, exe_day, day);
    this.maxDate = new Date(nextDate);
  }

  decimalAllContent($event) {
    console.log("Event", $event.target.value);
    let value = Number($event.target.value);
    let data = value.toFixed(2);
    $event.target.value = data;
  }

  setAmountData(data, index, CODE) {
    if (this.multitravel[index].hasOwnProperty('ACTUAL_EXPENDITURE')) {
      this.multitravel[index].Amount = data.target.value;
      this.multitravel[index].CODE = CODE;
    } else {
      this.multitravel[index]['ACTUAL_EXPENDITURE'] = data.target.value;
    }
  }
}
