import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject, forkJoin, of } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { RequestTravelPermissionService } from '../request-travel-permission/request-travel-permission.service'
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
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { checkProjectYearLock, calculateCarryForward, resolveBudgetSummary } from 'src/app/shared/project-lock.util';


import { withFileToken } from 'src/app/shared/file-url';
import { flowSuccess, MENU } from 'src/app/shared/flow-message';
@Component({
  selector: 'app-travel',
  templateUrl: './travel.component.html',
  styleUrls: ['./travel.component.scss']
})
export class TravelComponent implements OnInit {
  carryForwardAmount: number = 0;

  // new-proposal component
  @ViewChild(NewProposalComponent) child: NewProposalComponent;
  //input field autofocus
  @ViewChild("autofocus") myInputField: ElementRef;
  // api
  url = environment.base_url;
  // Created Form Group
  angForm: UntypedFormGroup;
  //for form validation 
  formSubmitted = false;
  proposalData: any;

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
  startdate: Date | null = null;
  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },

  ];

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
  travelId
  showFields: boolean = false;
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
    private _newProposal: NewProposalService,
    public router: Router,

  ) {
    // this.maxDate = new Date();
    this.minDate = new Date();
    // this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());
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

    this._RequestTravelPermissionService.getTravel().pipe(first()).subscribe((data) => {
      this.modeoftravel = data;
    });

    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {


      data.forEach(element => {

        if (element.name == 4) {
          this.documentMaster1.push(element);
        }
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

    this.isShowntable = true; // show by default
    this.isShownform = false; // hidden by default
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
      usablebalance: [""],
      expenditure: [""],
      receivedamt: [""],
      sanctionamt: [""],
      budgetHead: [""],
      travelName: [""]
    });
    this.angForm.controls['department'].disable()
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()
  }
  UpdateButton: boolean = false
  isSubmitting: boolean = false
  isUpdating: boolean = false
  hasPendingTravel: boolean = false
  // Method to insert data into database through NestJS
  submit(event) {
    if (event) {
      event.preventDefault();
    }
    if (this.isSubmitting || this.hasPendingTravel) {
      return;
    }
    if (checkProjectYearLock(this.proposalData)) {
      return;
    }
    this.formSubmitted = true;

    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    const dataToSend = {
      TRAN_NO: this.id,
      TravelData: this.multitravel,
      USER_NAME: result.USERNAME,
      EMP_CODE: result.EMP_CODE,
      TRAVEL_PLAN_NAME: formVal.travelName,
    };

    if (this.multitravel.length != 0) {
      this.isSubmitting = true;
      this._RequestTravelPermissionService.postData(dataToSend).subscribe({
        next: (data1) => {
          this.isSubmitting = false;
          flowSuccess('PI ने Travel विनंती सबमिट केली', `आता हे <b>HOD</b> कडे गेले आहे. त्यांना ते ${MENU.travelPending} मेन्यूमध्ये दिसेल. तुमची विनंती कुठे आहे ते ${MENU.proposalProgress} मध्ये पाहता येईल. HOD ने नाकारले तर ते तुम्हाला ${MENU.travelRejected} मध्ये दिसेल.`);
          this.router.navigateByUrl('/proposalpermissions/pendingTravelPermission');
          this.formSubmitted = false;
          this.resetForm();
        },
        error: (error) => {
          this.isSubmitting = false;
          console.error('Error occurred:', error);

          if (error.status === 400 && error.error?.message) {
            Swal.fire('Warning!', error.error.message, 'warning');
            this.router.navigateByUrl('/proposalpermissions/pendingTravelPermission');
          } else if (error.status === 500) {
            flowSuccess('PI ने Travel विनंती सबमिट केली', `आता हे <b>HOD</b> कडे गेले आहे. त्यांना ते ${MENU.travelPending} मेन्यूमध्ये दिसेल. तुमची विनंती कुठे आहे ते ${MENU.proposalProgress} मध्ये पाहता येईल. HOD ने नाकारले तर ते तुम्हाला ${MENU.travelRejected} मध्ये दिसेल.`);
            this.router.navigateByUrl('/proposalpermissions/pendingTravelPermission');
          } else if (error.status === 0) {
            Swal.fire('Error!', 'Server is unreachable. Please check your network or backend service.', 'error');
          } else {
            Swal.fire('Error!', error.error?.message || `Something went wrong: ${error.message}`, 'error');
          }

          this.formSubmitted = false;
        },
      });
    } else {
      Swal.fire('Warning', 'Please Fill Travel Details', 'warning');
    }
  }


  update($event) {
    if ($event) {
      $event.preventDefault();
    }
    if (this.isUpdating) {
      return;
    }
    this.isUpdating = true;
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    let data = this.angForm.value;
    data['TRAN_NO'] = this.id
    data['TravelData'] = this.multitravel
    data['USER_NAME'] = result.USERNAME
    data['EMP_CODE'] = result.EMP_CODE
    this._newProposal.updateData(data).subscribe({
      next: () => {
        this.isUpdating = false;
        this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");
        Swal.fire('Success!', 'Record Updated Successfully !', 'success');
        this.showButton = true;
        this.updateShow = false;
        this.newbtnShow = false;
        this.resetForm();
      },
      error: (err) => {
        this.isUpdating = false;
        console.error('Update error:', err);
        Swal.fire('Error!', 'Update failed', 'error');
      }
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
          this.angForm.controls['APPROX_EXPENDITURE'].reset()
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
          this.angForm.controls['APPROX_EXPENDITURE'].reset()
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
      }
    }

  }

  private formatDateForGrid(val: any): string {
    if (val === null || val === undefined || val === '' || val === 'Invalid date') {
      return '';
    }
    if (val instanceof Date) {
      return isNaN(val.getTime()) ? '' : moment(val).format('DD/MM/YYYY');
    }
    const raw = String(val).trim();
    if (!raw || raw.toLowerCase() === 'invalid date') {
      return '';
    }
    const parsedStrict = moment(raw, ['DD/MM/YYYY', 'D/M/YYYY', 'DD-MM-YYYY', 'D-M-YYYY', 'YYYY-MM-DD', moment.ISO_8601], true);
    if (parsedStrict.isValid()) {
      return parsedStrict.format('DD/MM/YYYY');
    }
    const fallback = moment(val);
    return fallback.isValid() ? fallback.format('DD/MM/YYYY') : '';
  }

  private parseDateForPicker(val: any): Date | null {
    if (val === null || val === undefined || val === '' || val === 'Invalid date') {
      return null;
    }
    if (val instanceof Date) {
      return isNaN(val.getTime()) ? null : val;
    }
    const raw = String(val).trim();
    if (!raw || raw.toLowerCase() === 'invalid date') {
      return null;
    }
    const parsedStrict = moment(raw, ['DD/MM/YYYY', 'D/M/YYYY', 'DD-MM-YYYY', 'D-M-YYYY', 'YYYY-MM-DD', moment.ISO_8601], true);
    if (parsedStrict.isValid()) {
      return parsedStrict.toDate();
    }
    const fallback = moment(val);
    return fallback.isValid() ? fallback.toDate() : null;
  }

  private normalizeTravelModes(rawModes: any): any[] {
    const modeList: any[] = Array.isArray(this.modeoftravel) ? this.modeoftravel : [];
    const resolveOne = (entry: any) => {
      if (entry === null || entry === undefined) return null;
      if (typeof entry === 'object') {
        const entryCode = entry.CODE ?? entry.id;
        const entryName = String(entry.NAME ?? entry.name ?? '').toLowerCase();
        const matched = modeList.find((m: any) => {
          const mCode = m?.CODE ?? m?.id;
          const mName = String(m?.NAME ?? m?.name ?? '').toLowerCase();
          return (entryCode != null && mCode == entryCode) || (!!entryName && mName === entryName);
        });
        return matched || entry;
      }
      const token = String(entry).trim();
      if (!token) return null;
      const byMatch = modeList.find((m: any) => {
        const mCode = m?.CODE ?? m?.id;
        const mName = String(m?.NAME ?? m?.name ?? '').toLowerCase();
        return String(mCode) === token || mName === token.toLowerCase();
      });
      return byMatch || { CODE: token, NAME: token };
    };

    if (Array.isArray(rawModes)) {
      return rawModes.map(resolveOne).filter(Boolean);
    }
    if (typeof rawModes === 'string') {
      return rawModes.split(',').map(resolveOne).filter(Boolean);
    }
    const single = resolveOne(rawModes);
    return single ? [single] : [];
  }

  AddDatatravel() {
    const formVal = this.angForm.value;
    const modes = this.normalizeTravelModes(formVal.TRAVEL_MODE_ID?.length ? formVal.TRAVEL_MODE_ID : this.ngTravel);
    const startStr = this.formatDateForGrid(formVal.TRAVEL_START_DATE || this.startdate);
    const endStr = this.formatDateForGrid(formVal.TRAVEL_END_DATE);
    const amount = (Number(this.angForm.controls['APPROX_EXPENDITURE'].value || 0)).toFixed(2);

    if (formVal.TRAVEL_FROM == "" || formVal.TRAVEL_FROM == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Start Travel Plan", "info");
      return;
    }
    if (formVal.TRAVEL_TO == "" || formVal.TRAVEL_TO == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for End Travel Plan", "info");
      return;
    }
    if (!modes.length) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Mode of Travelling", "info");
      return;
    }
    if (formVal.APPROX_EXPENDITURE == "" || formVal.APPROX_EXPENDITURE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for  Approx Expenditure", "info");
      return;
    }
    const usableBal = Number(this.angForm.controls['usablebalance']?.value || this.angForm.controls['receivedamt']?.value || this.angForm.controls['sanctionamt']?.value || 0);
    const currentGridTotal = this.multitravel.reduce((s, it) => s + Number(it.APPROX_EXPENDITURE || 0), 0);
    const expCost = Number(formVal.APPROX_EXPENDITURE || 0);
    if (usableBal > 0 && (currentGridTotal + expCost) > usableBal) {
      Swal.fire({
        icon: 'warning',
        title: 'मर्यादा ओलांडली!',
        text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
        confirmButtonText: 'ठीक आहे',
        confirmButtonColor: '#e0a030'
      });
      return;
    }
    if (!startStr) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Start Date", "info");
      return;
    }
    if (!endStr) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for End Date", "info");
      return;
    }

    const object = {
      TRAVEL_FROM: formVal.TRAVEL_FROM,
      TRAVEL_TO: formVal.TRAVEL_TO,
      TRAVEL_MODE_ID: modes,
      TRAVEL_MODE_NAME: modes,
      APPROX_EXPENDITURE: amount,
      TRAVEL_START_DATE: startStr,
      TRAVEL_END_DATE: endStr,
      COMMENT: formVal.COMMENT,
      Document: [...(this.imageObject1 || [])]
    };

    this.multitravel.push(object);
    this.resettravel();
  }

  edittravel(id) {
    const row = this.multitravel[id];
    if (!row) return;
    this.nomineeIndex = id;
    this.nomineeID = row.id;
    this.nomineeTrue = true;
    this.showbtn = false;
    this.editbutton = true;
    this.updateshowbtn = true;

    const modes = this.normalizeTravelModes(
      Array.isArray(row.TRAVEL_MODE_NAME) && row.TRAVEL_MODE_NAME.length
        ? row.TRAVEL_MODE_NAME
        : row.TRAVEL_MODE_ID
    );
    const startDateObj = this.parseDateForPicker(row.TRAVEL_START_DATE);
    const endDateObj = this.parseDateForPicker(row.TRAVEL_END_DATE);

    this.startdate = startDateObj;
    if (startDateObj) {
      this.onValueChange(startDateObj);
    }
    this.ngTravel = modes;
    this.imageObject1 = Array.isArray(row.Document) ? [...row.Document] : [];

    this.angForm.patchValue({
      TRAVEL_FROM: row.TRAVEL_FROM || '',
      TRAVEL_TO: row.TRAVEL_TO || '',
      TRAVEL_MODE_ID: modes,
      APPROX_EXPENDITURE: row.APPROX_EXPENDITURE ?? '',
      TRAVEL_START_DATE: startDateObj,
      TRAVEL_END_DATE: endDateObj,
      COMMENT: row.COMMENT || '',
    });
  }

  updateDatatravel() {
    const index = this.nomineeIndex;
    if (index === null || index === undefined || !this.multitravel[index]) {
      return;
    }
    const existingRow = this.multitravel[index];
    const formVal = this.angForm.value;
    const modes = this.normalizeTravelModes(formVal.TRAVEL_MODE_ID?.length ? formVal.TRAVEL_MODE_ID : this.ngTravel);
    const startStr = this.formatDateForGrid(formVal.TRAVEL_START_DATE || this.startdate || existingRow.TRAVEL_START_DATE);
    const endStr = this.formatDateForGrid(formVal.TRAVEL_END_DATE || existingRow.TRAVEL_END_DATE);

    if (formVal.TRAVEL_FROM == "" || formVal.TRAVEL_FROM == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Start Travel Plan", "info");
      return;
    }
    if (formVal.TRAVEL_TO == "" || formVal.TRAVEL_TO == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for End Travel Plan", "info");
      return;
    }
    if (!modes.length) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Mode of Travelling", "info");
      return;
    }
    if (formVal.APPROX_EXPENDITURE == "" || formVal.APPROX_EXPENDITURE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Approx Expenditure", "info");
      return;
    }
    if (!startStr) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Start Date", "info");
      return;
    }
    if (!endStr) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for End Date", "info");
      return;
    }

    const usableBal = Number(this.angForm.controls['usablebalance']?.value || this.angForm.controls['receivedamt']?.value || this.angForm.controls['sanctionamt']?.value || 0);
    const otherGridTotal = this.multitravel.reduce((s, it, idx) => idx === index ? s : s + Number(it.APPROX_EXPENDITURE || 0), 0);
    const expCost = Number(formVal.APPROX_EXPENDITURE || 0);
    if (usableBal > 0 && (otherGridTotal + expCost) > usableBal) {
      Swal.fire({
        icon: 'warning',
        title: 'मर्यादा ओलांडली!',
        text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
        confirmButtonText: 'ठीक आहे',
        confirmButtonColor: '#e0a030'
      });
      return;
    }

    const object = {
      TRAVEL_FROM: formVal.TRAVEL_FROM,
      TRAVEL_TO: formVal.TRAVEL_TO,
      TRAVEL_MODE_ID: modes,
      TRAVEL_MODE_NAME: modes,
      APPROX_EXPENDITURE: expCost.toFixed(2),
      TRAVEL_START_DATE: startStr,
      TRAVEL_END_DATE: endStr,
      COMMENT: formVal.COMMENT || '',
      Document: (this.imageObject1 && this.imageObject1.length) ? [...this.imageObject1] : (existingRow.Document || []),
      id: this.nomineeID
    };

    this.multitravel[index] = object;
    this.resettravel();
    this.showbtn = true;
    this.updateshowbtn = false;
    this.nomineeIndex = null;
    this.nomineeTrue = false;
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
    this.startdate = null;
    this.ngTravel = null;
    this.imageObject1 = [];
    this.selectedImgArrayDetails = [];
    this.isImgPreview = false;
    this.selectedImagePreview = '';
    const uploadInput = (document.getElementById("uploadSynopsis") || document.getElementById("file0")) as HTMLInputElement | null;
    if (uploadInput) {
      uploadInput.value = "";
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

  // Method for add decimal point and INR symbol
  decimalAllContent($event) {
    let value = Number($event.target.value);
    let data = value.toFixed(2);
    $event.target.value = data;
  }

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
    this.child.resetForm();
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
    let file = (event.target as HTMLInputElement)?.files?.[0];
    if (!file) return;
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
  temexp
  tempusebal
  tempres
  AddDate
  griddata1 = []
  editClickHandler(TRAN_NO) {
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
      if (checkProjectYearLock(data)) {
        this.router.navigateByUrl('/proposalpermissions/requestTravelPermission');
        return;
      }
      this.proposalData = data;
      console.log("data in edit", data)
      this.showButton = true;

      this._RequestTravelPermissionService.checkPending(TRAN_NO).subscribe({
        next: (pendingCheck: any) => {
          if (pendingCheck && pendingCheck.hasPending) {
            this.hasPendingTravel = true;
            this.showButton = false;
            Swal.fire({
              title: 'सूचना (Notice)',
              text: 'या प्रस्तावासाठी प्रवास परवानगी आधीच प्रलंबित आहे (Pending Travel Permission Request already exists).',
              icon: 'warning',
              confirmButtonText: 'OK'
            }).then(() => {
              this.router.navigateByUrl('/proposalpermissions/pendingTravelPermission');
            });
          }
        },
        error: (err) => console.log('checkPending error:', err)
      });

      this.backButton = true;
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.UpdateButton = false;

      } else {
        this.UpdateButton = true;
      }

      this.updateID = data.TRAN_NO;
      this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');

      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,
      });

      this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data1) => {
        this.selectHead = data;
        const headList = Array.isArray(data1) ? data1 : [];
        const travelHead = headList.find((e: any) => e.value == 3 || /travel/i.test(String(e.label || '')));
        this.travelId = travelHead ? travelHead.value : 3;

        this.griddata1 = [];
        (data.SanctionBudgetTran || []).forEach(element => {
          if (element.ITEM_TYPE == 'Non Recurring') {
            this.griddata1.push(element)
          }
        });
        (data.SanctionBudgetTran || []).forEach(element => {
          if (element.ITEM_TYPE == 'Recurring') {
            this.griddata1.push(element)
          }
        });

        const summary = resolveBudgetSummary(data, this.travelId || 3);
        const sanctionList = Array.isArray(data.SanctionBudgetTran) ? data.SanctionBudgetTran : [];
        const y1TravelRows = sanctionList.filter((r: any) =>
          Number(r.ITEM_HEAD_CODE) === Number(this.travelId || 3) &&
          (String(r.YEAR) === '1' || String(r.YEAR) === '1st Year' || Number(r.PROJECT_YEAR) === 1 || !r.YEAR)
        );
        const y2TravelRows = sanctionList.filter((r: any) =>
          Number(r.ITEM_HEAD_CODE) === Number(this.travelId || 3) &&
          (String(r.YEAR) === '2' || String(r.YEAR) === '2nd Year' || Number(r.PROJECT_YEAR) === 2)
        );
        const y1Sanction = y1TravelRows.reduce((s: number, r: any) => s + (Number(r.ITEM_SANC_COST || r.ITEM_COST) || 0), 0);
        const y2Sanction = y2TravelRows.reduce((s: number, r: any) => s + (Number(r.ITEM_SANC_COST || r.ITEM_COST) || 0), 0);

        // Project is in Year 2 ONLY IF Year 1 report is submitted or 2nd installment is recorded or explicitly PROJECT_YEAR >= 2:
        const hasYear1Report = (data.yearReportTran || []).some((r: any) => Number(r.PROJECT_YEAR) === 1 || !r.PROJECT_YEAR);
        const hasInstallment2 = (data.paymentTran || []).length >= 2;
        const isActuallyYear2 = (Number(data.PROJECT_YEAR) >= 2) || (hasYear1Report && hasInstallment2);

        const activeSanction = (!isActuallyYear2 && y1Sanction > 0) ? y1Sanction : summary.sanctionedAmount;
        const activeReceived = (!isActuallyYear2 && y1Sanction > 0) ? y1Sanction : summary.receivedAmount;

        this.angForm.patchValue({
          'budgetHead': summary.budgetHead,
          'sanctionamt': activeSanction.toFixed(2),
          'receivedamt': activeReceived.toFixed(2)
        });

        this._RequestTravelPermissionService.getFormData(TRAN_NO).subscribe(request => {
          const reqList = Array.isArray(request) ? request : [];
          if (reqList.length > 0) {
            const actualCalls = reqList.map((el: any) =>
              this._RequestTravelPermissionService.getFormData1(Number(el.TRAVEL_NAME_CODE))
            );
            forkJoin(actualCalls).subscribe({
              next: (results: any[]) => {
                let result1 = 0;
                let year2Spent = 0; // NEW: only year-2 requests
                reqList.forEach((element: any, idx: number) => {
                  const resArr = Array.isArray(results[idx]) ? results[idx] : [];
                  const matched = resArr.find((d: any) => d['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE']);
                  const spentNow = matched ? Number(matched.ACTUAL_EXPENDITURE || 0) : Number(element.APPROX_EXPENDITURE || 0);
                  result1 += spentNow;
                  if (Number(element.PROJECT_YEAR || 1) >= 2) { year2Spent += spentNow; }
                });
                this.tempres = result1;

                if (isActuallyYear2) {
                  const cf = calculateCarryForward(data.SanctionBudgetTran, reqList, this.travelId);
                  this.carryForwardAmount = cf.carryForwardAmount;
                  let effectiveReceived = cf.totalAvailableYear2 || (cf.year2Sanction + cf.carryForwardAmount);
                  // NEW: when year 1 was closed (carry-forward stored) the carry already is "year-1 sanction - year-1 spending", so year-1 requests
                  // must not be subtracted again (15,000 of the year-1 trip was deducted from the year-2 balance a second time).
                  if (y2TravelRows.some((r: any) => Number(r.CARRY_FORWARD) > 0)) { result1 = year2Spent; this.tempres = year2Spent; }
                  this.tempusebal = Math.max(0, effectiveReceived - result1);
                  this.angForm.patchValue({
                    'sanctionamt': effectiveReceived.toFixed(2),
                    'receivedamt': effectiveReceived.toFixed(2),
                    'expenditure': result1.toFixed(2),
                    'usablebalance': this.tempusebal.toFixed(2)
                  });
                } else {
                  this.carryForwardAmount = 0;
                  this.tempusebal = Math.max(0, activeReceived - result1);
                  this.angForm.patchValue({
                    'expenditure': result1.toFixed(2),
                    'usablebalance': this.tempusebal.toFixed(2)
                  });
                }
              },
              error: () => {
                const approxSum = reqList.reduce((s: number, el: any) => s + Number(el.APPROX_EXPENDITURE || 0), 0);
                this.tempres = approxSum;
                this.carryForwardAmount = 0;
                this.tempusebal = Math.max(0, activeReceived - approxSum);
                this.angForm.patchValue({
                  'expenditure': approxSum.toFixed(2),
                  'usablebalance': this.tempusebal.toFixed(2)
                });
              }
            });
          } else {
            if (isActuallyYear2) {
              const cf = calculateCarryForward(data.SanctionBudgetTran, [], this.travelId);
              this.carryForwardAmount = cf.carryForwardAmount;
              let temp = cf.totalAvailableYear2 || (cf.year2Sanction + cf.carryForwardAmount);
              this.angForm.patchValue({
                'sanctionamt': temp.toFixed(2),
                'receivedamt': temp.toFixed(2),
                'expenditure': '0.00',
                'usablebalance': temp.toFixed(2)
              });
            } else {
              this.carryForwardAmount = 0;
              this.angForm.patchValue({
                'sanctionamt': activeSanction.toFixed(2),
                'receivedamt': activeReceived.toFixed(2),
                'expenditure': '0.00',
                'usablebalance': activeReceived.toFixed(2)
              });
            }
          }
        });
      });


      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })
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
  }

  back() {
    this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");
  }

  onValueChange(value: any): void {
    const data = this.parseDateForPicker(value);
    if (!data) {
      this.maxDate = null;
      return;
    }
    const year = data.getFullYear();
    const month = data.getMonth();
    const day = data.getDate();
    const nextDate = new Date(year, month + 12, day);
    this.maxDate = new Date(nextDate);
  }

  burl1 = environment.base_url1;
  urlMapnew: SafeResourceUrl
  showHideBudget: boolean = false

  viewImagePreviewdatanew() {
    if (this.showHideBudget == true) {
      this.showHideBudget = false
    } else {
      this.showHideBudget = true
    }
  }

}
