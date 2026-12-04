import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from "@angular/forms";
import { NgSelectConfig } from '@ng-select/ng-select';
import Swal from 'sweetalert2';

import { ApprovedService } from './approved.service'
import { Observable } from 'rxjs';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// API
import { environment } from '../../../../environments/environment';
import moment from 'moment';
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { OpenBudgetHeadService } from '../../sanctionedProjects/open-budget-head/open-budget-head.service';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';

import { withFileToken } from 'src/app/shared/file-url';
import { flowSuccess, MENU, channelApprovedText, channelRejectedText } from 'src/app/shared/flow-message';
// For fetching values from backend
@Component({
  selector: 'app-approved',
  templateUrl: './approved.component.html',
  styleUrls: ['./approved.component.scss']
})
export class ApprovedComponent implements OnInit {

  // new-proposal component
  @ViewChild(NewProposalComponent) child: NewProposalComponent;
  // api
  url = environment.base_url;
  // for form validation 
  formSubmitted = false;
  documentMaster
  // Created Form Group
  angForm: UntypedFormGroup;

  // Variables for hide/show add and update button
  showButton: boolean = false;
  showButton1: boolean = true;
  updateShow: boolean = false;
  RejectButton: boolean = true;
  RejectButton1: boolean = false;
  newbtnShow: boolean = false;
  // variables for hide show approve/reject buttons
  showapprovebtn: boolean = true;
  showrejectbtn: boolean = true;
  multiNominee = [];

  selectedTypee: number;
  selectedHeadd: number;
  selectedSubHeadd: number;
  selectequimentQty: number;
  selectedCar: number;
  selectfundingagency: number;
  selectschemename: number;
  selectdepartname: number;
  griddata = [];
  private _summaryCacheGrid: any[] = null;
  private _summaryCacheLen = -1;
  private _summaryRows: any[] = [];
  year1Total = 0;
  year2Total = 0;
  grandTotal = 0;

  /** Strip trailing year tags like "(1st Year)" / "(2nd Year)" when displaying Sub Head labels. */
  cleanName(name: string): string {
    if (!name) return '';
    return String(name)
      .replace(/\s*(\(|\[)(?:1st|2nd|3rd|\d+th|Year[- ]?\d+|Y\d+)[^\]\)]*(\)|\])/gi, '')
      .trim();
  }

  private resolveBudgetYear(item: any, seenSubHeads?: Map<string, number>): number {
    const rawName = (item?.ITEM_SUB_HEAD_NAME || item?.ITEM_HEAD_NAME || '').toString();
    let yr = 1;

    if (item?.PROJECT_YEAR) {
      yr = Number(item.PROJECT_YEAR) || 1;
    } else if (item?.YEAR != null && String(item.YEAR).trim() !== '') {
      const yearStr = String(item.YEAR).trim();
      yr = (Number(yearStr) === 2 || /2nd|second|year[- ]?2|\by2\b/i.test(yearStr)) ? 2 : 1;
    } else if (/2nd Year|Year[- ]?2|Y2/i.test(rawName)) {
      yr = 2;
    } else if (/1st Year|Year[- ]?1|Y1/i.test(rawName)) {
      yr = 1;
    } else if (/3rd Year|Year[- ]?3|Y3/i.test(rawName)) {
      yr = 3;
    } else if (seenSubHeads) {
      const key = `${item?.ITEM_TYPE}_${item?.ITEM_SUB_HEAD_CODE || this.cleanName(rawName)}`;
      yr = (seenSubHeads.get(key) || 0) + 1;
      seenSubHeads.set(key, yr);
    }

    return yr;
  }

  private syncBudgetSummary(): void {
    const list = Array.isArray(this.griddata) ? this.griddata : [];
    if (this._summaryCacheGrid === list && this._summaryCacheLen === list.length) {
      return;
    }
    this._summaryCacheGrid = list;
    this._summaryCacheLen = list.length;

    const map = new Map<string, { name: string; type: string; year1: number; year2: number; total: number }>();
    let y1Sum = 0;
    let y2Sum = 0;
    let totalSum = 0;

    for (const item of list) {
      const cleanSubName = this.cleanName(item.ITEM_SUB_HEAD_NAME || item.ITEM_HEAD_NAME || item.ITEM_TYPE);
      const key = `${item.ITEM_TYPE}_${item.ITEM_SUB_HEAD_CODE || cleanSubName}`;
      const cost = Number(item.ITEM_COST) || 0;
      const yr = this.resolveBudgetYear(item);

      if (!map.has(key)) {
        map.set(key, {
          name: cleanSubName,
          type: item.ITEM_TYPE,
          year1: 0,
          year2: 0,
          total: 0
        });
      }
      const entry = map.get(key);
      if (yr === 1) {
        entry.year1 += cost;
        y1Sum += cost;
      } else if (yr === 2) {
        entry.year2 += cost;
        y2Sum += cost;
      }
      entry.total += cost;
      totalSum += cost;
    }

    this._summaryRows = Array.from(map.values());
    this.year1Total = y1Sum;
    this.year2Total = y2Sum;
    this.grandTotal = totalSum;
  }

  get combinedSummary(): any[] {
    this.syncBudgetSummary();
    return this._summaryRows;
  }

  getYearTotal(year: number): number {
    this.syncBudgetSummary();
    return year === 1 ? this.year1Total : year === 2 ? this.year2Total : 0;
  }

  getGrandTotal(): number {
    this.syncBudgetSummary();
    return this.grandTotal;
  }
  selectedDuration: number;
  ngDate = new Date()
  showbtn: boolean = true;
  updateshowbtn: boolean = false;
  nomineeTrue: boolean;
  editbutton: boolean;
  gridID: any;
  gridIndex: any;

  bsValue: Date = new Date();
  maxDate: Date;
  minDate: Date;

  disabledate
  // variable for date
  datemax: string;
  showImage: boolean;
  // isCarform
  isCarform: boolean = false; // hidden by default

  @Input() childMessage: string;
  updateID: any;
  myDiv: any;
  dtElement: any;
  ProposalData: any;
  id: any;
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
  showChannel: boolean = false
  ChannelNAME
  ChannelEmpNAME
  channel = [];
  imageObject1 = new Array();
  selectedImgArrayDetails1 = [];
  selectedImagePreview1: string = "";
  channelMessage: boolean = false
  showChannel1: boolean = false
  receitno
  paymentno
  rpdate
  budgetData = []
  budgetData1 = []
  sanctionData = []
  prosanctionedbudget = []
  budgetDataHead = ['Type', 'Budget Head', 'Head', 'Sub Head', 'Quantity', 'Estimated Cost']
  backBudegetButton: boolean = false
  addBudegetButton: boolean = false
  showtable: boolean = false
  proposeDoc2 = []
  backButton: boolean = false
  datereq: boolean = false
  imageObject = new Array();
  selectedImgArrayDetails = [];
  isImgPreview: boolean = false
  selectedImagePreview: string = "";
  budgetAllocation: boolean = false
  ngfinyear: any
  tabledata: boolean = false
  clickButton: boolean = false
  urlMap: SafeResourceUrl
  urlMap3: SafeResourceUrl
  roleMaster: any[]
  tables: any[]
  temprole = []
  ngRoleMaster: any = null
  ngtablename: any = null
  showFields: boolean = false;
  documentMaster1 = []
  documentMaster2 = []
  priority
  statustable: boolean = false
  // modeoftravel
  modeoftravel = [
    { id: 1, name: "Local" },
    { id: 2, name: "Bus" },
    { id: 3, name: "Car(Owned)" },
    { id: 4, name: "Car(Hired)" },
    { id: 5, name: "Train" },
    { id: 6, name: "Air" },
  ];
  approvedLastPriority: any;
  constructor(
    private fb: UntypedFormBuilder,
    public router: Router,
    private http: HttpClient,
    private route: ActivatedRoute,
    // private route: ActivatedRoute,
    private config: NgSelectConfig,
    private _approved: ApprovedService,
    public _DurationDropdown: DurationDropdownService,
    private _newProposal: NewProposalService,
    // for dropdown
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public sanitizer: DomSanitizer,
    public _documentDropdown: DocumentDropdownService,
    private _OpenBudgetHeadService: OpenBudgetHeadService,
    public _employeeRole: EmployeeRoleDropdownService,

  ) {

    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
    if (this.id == undefined) {
      this.showFields = false
    } else {
      this.showFields = true
      this.editClickHandler(this.id)
    }

    if (this.childMessage != undefined) {
      this.editClickHandler(this.childMessage);
      this.resetForm();
    }
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());

    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
  }

  ngOnInit(): void {
    this.showButton = true;
    this.showButton1 = false;
    this.RejectButton = true;
    this.RejectButton1 = true;
    this.updateShow = false;
    this.newbtnShow = false;
    this.createForm();
    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {

      console.log("Tran No" , this.id)
      this.documentMaster = data;
      data.forEach(element => {
        if (element.name == 11) {
          this.documentMaster1.push(element);
        }
      })
      this.documentMaster2 = this.documentMaster1;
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

   this._approved.getApprovedLastPriority(this.id)
  .pipe(first())
  .subscribe((data) => {
    console.log(data);

    if (data && data.length > 0) {
       this.approvedLastPriority = data[0].APPROVED_LAST_PRIORITY;
    }
  });

    this._employeeRole.getEmployeeRoleList().subscribe(data => {
      data.forEach(element => {
        if (element.value > 9) {
          this.temprole.push(element)
        }
      });
      this.roleMaster = this.temprole;
    });

    this._employeeRole.getEmployeeAccessTableRoleList().subscribe(data => {
      this.tables = data;
    });


  }

  getcode(event) {
    this._SelectSubHeadDropdown.getselectSubHeadList(event.value).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
    });
  }
  counter(i: number) {
    return new Array(i);
  }
  // Method to handle validation of form
  createForm() {
    this.angForm = this.fb.group({
      name: ["", [Validators.pattern, Validators.required]],
      department: ["", [Validators.pattern, Validators.required]],
      schemeName: ["", [Validators.pattern, Validators.required]],
      projectTitle: ["", [Validators.pattern, Validators.required]],
      fundAgency: ["", [Validators.pattern, Validators.required]],
      duration: ["", [Validators.pattern, Validators.required]],
      proposedAmt: ["", [Validators.pattern, Validators.required]],
      ITEM_TYPE: [""],
      ITEM_HEAD_CODE: [""],
      ITEM_SUB_HEAD_CODE: [""],
      ITEM_QTY: [""],
      ITEM_COST: [""],
      uploadSynopsis: [""],
      consentletter: [""],
      endorsementletter: [""],
      forwardingletter: [""],
      sanctionLetter: ["", [Validators.required]],
      currentdate: [""],
      startTravelPlan: [""],
      EndTravelPlan: [""],
      Local: new UntypedFormControl('Local'),
      Car: new UntypedFormControl('Hired'),
      ApproxExp: [""],
      StartDate: [""],
      EndDate: [""],
      Comment: [""],
      attachletter: [""],
      currentdateb: [""],
      DATE: [""],
      YEAR: [""],
      DEPT_COMMENT: [""],
      CHANN_COMMENT: [""],
      total: [""],
      roleMasters: [""],
      SANCTION_YEAR_AMOUNT: [""],
      FUNDING_AGENCY_CODE: [""],
      SCHEME_CODE: [''],
      DEPARTMENT_CODE: [''],
      EMP_CODE: [''],
      HOD_COMMENT: [''],
      TABLENAME: [''],
      TABLE_COMMENT: ['']
    });
    this.angForm.controls['department'].disable()
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()
  }

  fileChangeEvent1(event: Event, id, valueid) {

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
  // for navigate form to pending approval
  Back() {
    this.router.navigate(['/MyProjectProposal/pendingApproval']);
  }
  BackRejectHod() {
    this.router.navigate(['/MyProjectProposal/rejectByHOD']);
  }
  // for navigate form to pending approval
  Back1() {
    this.router.navigate(['/MyProjectProposal/deptReject']);
  }

  BackChannel() {
    this.router.navigate(['MyProjectProposal/deptApproval']);
  }

  BackChannelReject() {
    this.router.navigate(['/MyProjectProposal/rejectProposalChannel']);
  }

  // Method to submit 
  submitHOD(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    if (!formVal.HOD_COMMENT || formVal.HOD_COMMENT.trim() === '') {
      Swal.fire('Warning!', 'Please Enter Comment!', 'warning');
      return;
    }
    const dataToSend = {
      TRAN_NO: this.id,
      AGENCY_CODE: this.ngfundAgency,
      HOD_APPROVAL: 1,
      HOD_COMMENT: formVal.HOD_COMMENT,
      SENDER_EMAIL: result.EMAIL,
    }
    this._approved.updateData1(dataToSend).subscribe(data1 => {
      flowSuccess('HOD ने प्रस्ताव पुढे पाठवला', `आता हे <b>Table / Clerk</b> कडे गेले आहे. त्यांना ते ${MENU.proposalPending} मेन्यूमध्ये दिसेल.`);
      this.router.navigateByUrl("/MyProjectProposal/pendingApproval");
      this.formSubmitted = false;
      this.showapprovebtn = false

    }, error => {
      if (error.error.statusCode == 500) {
        Swal.fire({
          title: '',
          text: "Server connection issue",
          icon: 'error',
          confirmButtonColor: '#229954',
          confirmButtonText: 'OK'
        })
        Swal.fire('Warning!', 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.', 'warning');   // was: a "Success" message even though the server failed
        this.router.navigateByUrl("/MyProjectProposal/pendingApproval");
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
    })


    this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    this.resetForm();
  }

  submit(event) {
    event.preventDefault();
    this.formSubmitted = true;
    const formVal = this.angForm.value;

    const dataToSend = {
      TRAN_NO: this.id,
      DEPARTMENT_TABLE_ALLOCATION_STATUS: 1,
      DEPARTMENT_ALLOCATED_TABLE: this.ngtablename,
      DEPT_COMMENT: formVal.DEPT_COMMENT
    }

    this._approved.updateData(dataToSend).subscribe(data1 => {
      flowSuccess('HOD ने Table साठी नेमले (Allocate)', `आता हे <b>Table / Clerk</b> कडे गेले आहे. त्यांना ते ${MENU.proposalPending} मेन्यूमध्ये दिसेल.`);
      this.router.navigateByUrl("/MyProjectProposal/pendingApproval");
      //   send mail
      this.formSubmitted = false;
      this.showapprovebtn = false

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

      })

    this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    this.resetForm();

  }

  submittable(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    if (!formVal.TABLE_COMMENT || formVal.TABLE_COMMENT.trim() === '') {
      Swal.fire('Warning!', 'Please Enter Comment!', 'warning');
      return;
    }
    const dataToSend = {
      TRAN_NO: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 1,
      TABLE_COMMENT: formVal.TABLE_COMMENT,
      TABLE_NAME: result.NAME,
      Document: this.imageObject,
      SENDER_EMAIL: result.EMAIL,
      DPT_CODE: result.DPT_CODE,
    }

    this._approved.updateDatatable(dataToSend).subscribe(data1 => {
      flowSuccess('Table / Clerk ने चॅनेल मंजुरीसाठी पाठवले', `आता हे <b>Superintendent (9)</b> कडे गेले आहे. त्यांना ते ${MENU.proposalChannel} मेन्यूमध्ये दिसेल. तेच अंतिम मंजुरीची पातळी निवडतील.`);
      this.router.navigateByUrl("/MyProjectProposal/pendingApproval");
      this.formSubmitted = false;
      this.showapprovebtn = false

    }, error => {
      if (error.error.statusCode == 500) {
        Swal.fire({
          title: '',
          text: "Server connection issue",
          icon: 'error',
          confirmButtonColor: '#229954',
          confirmButtonText: 'OK'
        })
        Swal.fire('Warning!', 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.', 'warning');   // was: a "Success" message even though the server failed
        this.router.navigateByUrl("/MyProjectProposal/approvedProposal");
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
    })

    this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    this.resetForm();
  }

  rejecttable() {
    this.formSubmitted = true;
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    if (!formVal.TABLE_COMMENT || formVal.TABLE_COMMENT.trim() === '') {
      Swal.fire('Warning!', 'Please Enter Comment!', 'warning');
      return;
    }
    const dataToSend = {
      TRAN_NO: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 2,
      TABLE_COMMENT: formVal.TABLE_COMMENT,
      TABLE_NAME: result.NAME,
      Document: this.imageObject,
      SENDER_EMAIL: result.EMAIL,
      DPT_CODE: result.DPT_CODE,
    }

    this._approved.updateDatatable(dataToSend).subscribe(data1 => {
      flowSuccess('Table / Clerk ने प्रस्ताव परत पाठवला', `तो परत गेला आहे. PI आणि HOD ला तो ${MENU.proposalRejectTable} मेन्यूमध्ये दिसेल. तुम्ही दिलेले कारण (comment) त्यांना दिसेल.`);
      this.router.navigateByUrl("/MyProjectProposal/pendingApproval");
      this.formSubmitted = false;
      this.showapprovebtn = false
    }, error => {
      if (error.error.statusCode == 500) {
        Swal.fire({
          title: '',
          text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
          icon: 'warning',
          confirmButtonColor: '#229954',
          confirmButtonText: 'OK'
        })
        this.router.navigateByUrl("/MyProjectProposal/pendingApproval");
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
    })

    this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    this.resetForm();
  }

  deptreject(event) {
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      TRAN_NO: this.id,
      DEPARTMENT_TABLE_ALLOCATION_STATUS: 2,
      DEPARTMENT_ALLOCATED_TABLE: this.ngtablename,
      DEPT_COMMENT: formVal.DEPT_COMMENT,
      SENDER_EMAIL: result.EMAIL,

    }
    this._approved.updateData(dataToSend).subscribe(data1 => {
      flowSuccess('विभागाने प्रस्ताव नाकारला', `तो परत गेला आहे. PI आणि HOD ला तो ${MENU.proposalRejectTable} मेन्यूमध्ये दिसेल.`);
      this.router.navigateByUrl("/MyProjectProposal/pendingApproval");

      this.formSubmitted = false;
      this.showapprovebtn = false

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

      })

    this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    //To clear form
    this.resetForm();

  }
  rejectHOD(event) {
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    if (!formVal.HOD_COMMENT || formVal.HOD_COMMENT.trim() === '') {
      Swal.fire('Warning!', 'Please Enter Comment!', 'warning');
      return;
    }
    const dataToSend = {

      TRAN_NO: this.id,
      AGENCY_CODE: this.ngfundAgency,
      HOD_APPROVAL: 2,
      HOD_COMMENT: formVal.HOD_COMMENT,
      SENDER_EMAIL: result.EMAIL,
    }
    this._approved.updateData1(dataToSend).subscribe(data1 => {
      flowSuccess('HOD ने प्रस्ताव नाकारला', `तो <b>PI</b> कडे परत गेला आहे. PI ला तो ${MENU.proposalRejectHod} मेन्यूमध्ये दिसेल. तुम्ही दिलेले कारण (comment) PI ला दिसेल.`);
      this.router.navigateByUrl("/MyProjectProposal/pendingApproval");

      this.formSubmitted = false;
      this.showapprovebtn = false

    },
      error => {

        if (error.error.statusCode == 500) {
          Swal.fire({
            title: '',
            text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
            icon: 'warning',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
          this.router.navigateByUrl("/MyProjectProposal/pendingApproval");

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

      })

    this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    //To clear form
    this.resetForm();

  }
  AddDate
  employee_code
  hodButton: boolean = false
  hodRejectedBack: boolean = false
  tableRejectedBack: boolean = false
  channelRejectedBack: boolean = false
  isClerkRejected: boolean = false
  isChannelRejected: boolean = false
  isSupReturnedToClerk: boolean = false
  isChannelReturnedToOfficer: boolean = false
  returnedByRoleName: string = ''
  ShowReject: boolean = false
  ShowReject1: boolean = false
  TableButton: boolean = false
  Showstatus: boolean = false
  hod_status
  ngrejectdatadept
  ngrejectdataHOD
  tableattach
  tableName
  tableComment
  clerkremark: boolean = false
  sanctionletterdate
  projectstartdate
  projectenddate
  proposeDoc3 = []
  griddata1 = []
  editClickHandler(TRAN_NO) {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.showButton = false;
    this.showButton = false;
    this.RejectButton = false;
    this.RejectButton1 = false;
    this.updateShow = true;
    this.newbtnShow = true;

    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
      console.log("result - >>>", data);

      this.employee_code = data.EMP_CODE
      this.hodRejectedBack = false
      this.tableRejectedBack = false
      this.channelRejectedBack = false
      this.isClerkRejected = false
      this.isChannelRejected = false
      this.isSupReturnedToClerk = false
      this.isChannelReturnedToOfficer = false
      this.returnedByRoleName = ''
      if (data.DEPARTMENT_TABLE_ALLOCATION_STATUS == 1) {

      }
      if (data.HOD_APPROVAL == 1) {
        this.hod_status = data.HOD_APPROVAL
        this.Showstatus = true

        this.hodButton = false
        const empRoleCode = Number(result?.employee?.[0]?.empRole?.CODE || 0);
        const isClerk = empRoleCode === 6 || Number(this.priority) === 6;
        const isSupReturnedToClerk = Number(data.STATUS_CODE) === 2 && Number(data.CHANNEL_APPROVAL_ALLOCATION) === 2;

        if (isClerk && (Number(data.CHANNEL_APPROVAL_ALLOCATION) === 0 || Number(data.CHANNEL_APPROVAL_ALLOCATION) === 2)) {
          this.TableButton = true
        } else {
          this.TableButton = false
        }
        this.showButton = false
        this.RejectButton1 = false
        this.hodButton = false

        if (data.STATUS_CODE == 2) {
          this.statustable = true
          this.tableName = data.TABLE_NAME
          this.showButton = false
          this.showButton1 = false
          this.RejectButton = false
          this.RejectButton1 = false
          this.hodButton = false
          this.showChannel = false
          this.showChannel1 = false
          this.channelMessage = false
          this.backButton = false
          this.ShowReject = true
          if (isClerk && isSupReturnedToClerk) {
            this.TableButton = true
            this.isSupReturnedToClerk = true
            this.isChannelRejected = false
            this.channelRejectedBack = false
          } else {
            this.TableButton = false
            this.isSupReturnedToClerk = false
            this.isChannelRejected = true
            this.channelRejectedBack = true
          }
          this.channel = []
          this._approved.getChannelApproveData(TRAN_NO).subscribe(res => {
            if (Array.isArray(res) && res.length) {
              this.channel = res
                .filter(ele => this.id == ele.TRAN_NO)
                .sort((a, b) => Number(a.CODE || 0) - Number(b.CODE || 0));
              const rejRows = this.channel.filter(element => element.STATUS_CODE == 2);
              const rejRow = rejRows[rejRows.length - 1] || this.channel[this.channel.length - 1];
              if (rejRow) {
                this.ngrejectdatadept = rejRow.CHANN_COMMENT;
              }
              const lastEle = this.channel[this.channel.length - 1];
              const lastPriority = Number(lastEle?.Priority || 0);
              const lastStatus = Number(lastEle?.STATUS_CODE || 0);
              const approvAccess = Number(result?.employee?.[0]?.empRole?.APPROV_ACCESS || 0);
              const userPriority = Number(result?.employee?.[0]?.empRole?.mstDocFlowMasterRole?.[0]?.Priority ?? empRoleCode ?? 0);

              // When a higher channel officer (e.g. AR=10) rejects, send action back to the previous channel officer (e.g. Superintendent=9)
              if (approvAccess === 1 && lastStatus === 2 && userPriority > 0 && userPriority === lastPriority - 1) {
                this.ChannelNAME = result.employee[0].empRole.NAME
                this.ChannelEmpNAME = result.NAME
                this.showChannel = true
                this.showChannel1 = false
                this.channelMessage = false
                this.isChannelRejected = false
                this.isChannelReturnedToOfficer = true
                this.returnedByRoleName = lastEle?.EMP_ROLE_NAME || 'Higher Authority'
              }
            }
          });
        } else if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
          this.statustable = true
          this.tableName = data.TABLE_NAME
          this.TableButton = false
          this.showButton = false
          this.showButton1 = false
          this.RejectButton = false
          this.RejectButton1 = false
          this.backButton = true
          this.hodButton = false
          if (result.employee[0].empRole.APPROV_ACCESS == 1) {
            this.channel = []
            this._approved.getChannelApproveData(TRAN_NO).subscribe(res => {
              const sortedRes = Array.isArray(res)
                ? res.filter(ele => this.id == ele.TRAN_NO).sort((a, b) => Number(a.CODE || 0) - Number(b.CODE || 0))
                : [];
              this.channel = sortedRes;
              const userPriority = Number(result.employee[0].empRole.mstDocFlowMasterRole?.[0]?.Priority || 0);
              const canActPending = Number(data.STATUS_CODE) === 0;

              if (!canActPending) {
                this.showChannel = false
                this.channelMessage = false
                this.showChannel1 = false
                return;
              }

              if (sortedRes.length === 0) {
                if (userPriority == 9) {
                  this.ChannelNAME = result.employee[0].empRole.NAME
                  this.ChannelEmpNAME = result.NAME
                  this.showChannel = true
                  this.channelMessage = false
                  this.showChannel1 = true
                } else {
                  this.showChannel = false
                  this.channelMessage = false
                  this.showChannel1 = false
                }
                return;
              }

              const lastEle = sortedRes[sortedRes.length - 1];
              const lastPriority = Number(lastEle.Priority);
              const lastStatus = Number(lastEle.STATUS_CODE);

              if (userPriority === 9 && lastPriority === 9 && lastStatus === 2) {
                this.ChannelNAME = result.employee[0].empRole.NAME
                this.ChannelEmpNAME = result.NAME
                this.showChannel = false
                this.showChannel1 = true
                this.channelMessage = false
              } else if (lastStatus === 1 && userPriority === lastPriority + 1) {
                this.ChannelNAME = result.employee[0].empRole.NAME
                this.ChannelEmpNAME = result.NAME
                this.showChannel = true
                this.showChannel1 = false
                this.channelMessage = false
              } else if (lastStatus === 2 && userPriority === lastPriority - 1) {
                this.ChannelNAME = result.employee[0].empRole.NAME
                this.ChannelEmpNAME = result.NAME
                this.showChannel = true
                this.showChannel1 = false
                this.channelMessage = false
              } else if (userPriority === lastPriority) {
                this.showChannel = false
                this.channelMessage = false
                this.showChannel1 = false
              } else {
                this.showChannel = false
                this.channelMessage = true
                this.showChannel1 = false
              }
            })
          } else {
            this.showButton = true
            this.showButton1 = false
            this.RejectButton = true
            this.RejectButton1 = true
            this.showChannel = false
            this.channelMessage = false
            this.showtable = false
          }
          if (data.STATUS_CODE == 1) {
            this.showtable = true

            for (let i = 0; i <= data.fundingAgencyAttach.length - 1; i++) {

              data.fundingAgencyAttach[i]['NAME'] = data.fundingAgencyAttach[i]['fundingAgencyAttachDoc'].NAME
            }
            this.proposeDoc3 = data.fundingAgency

            this.sanctionletterdate = data.SANCTION_DATE
            this.projectstartdate = data.PROJECT_START_DATE
            this.projectenddate = data.PROJECT_END_DATE
            data.SanctionBudgetTran.forEach(element => {
              if (element.ITEM_TYPE == 'Non Recurring') {
                this.griddata1.push(element)
              }
            });
            data.SanctionBudgetTran.forEach(element => {
              if (element.ITEM_TYPE == 'Recurring') {
                this.griddata1.push(element)
              }
            });
          } else {
            this.backButton = true
            this.addBudegetButton = false
            this.backBudegetButton = false
            this.showtable = false
          }
        } else if (data.CHANNEL_APPROVAL_ALLOCATION == 2) {
          this.ShowReject = true
          this._approved.getChannelApproveData(TRAN_NO).subscribe(res => {
            res.forEach(element => {
              if (element.Priority == 9) {
                this.ngrejectdatadept = element.CHANN_COMMENT
              }

            });
          })

        } else {

          this.showButton1 = false
          this.RejectButton = false
          this.RejectButton1 = false
          this.showChannel = false
          this.backButton = false
          this.showtable = false
          this.hodButton = false

        }

      } else {
        this.hod_status = data.HOD_APPROVAL
        const isHodRejected = data.HOD_APPROVAL == 2;
        const isClerkRejected = data.CHANNEL_APPROVAL_ALLOCATION == 2;
        this.isClerkRejected = isClerkRejected;
        if (this.priority == 7 && !isHodRejected) {
          this.Showstatus = false

        } else {
          this.Showstatus = true

        }
        let data1: any = localStorage.getItem('user');
        let result = JSON.parse(data1);
        this.showButton1 = false
        this.showButton = false
        this.hodRejectedBack = isHodRejected;
        // Show Forward/Reject buttons to HOD only while proposal is pending at HOD (HOD_APPROVAL == 0).
        if (result.employee[0].empRole.CODE == 7 && data.HOD_APPROVAL == 0) {
          if (isClerkRejected) {
            this.ngrejectdataHOD = data.TABLE_COMMENT
            this.ShowReject1 = true
          }

          this.hodButton = true
          this.RejectButton1 = false


        } else {
          this.hodButton = false
          this.RejectButton1 = false
          if (isClerkRejected) {
            this.ngrejectdatadept = data.TABLE_COMMENT
            this.ShowReject = true
            this.tableRejectedBack = result.employee[0].empRole.CODE == 6
          }
        }
      }

      this.updateID = data.TRAN_NO;
      this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');
      this.griddata = [];
      const seenSubHeads = new Map<string, number>();
      const budgetItems = Array.isArray(data?.proposedBudget) ? data.proposedBudget : [];
      const taggedItems = budgetItems.map(element => {
        const yr = this.resolveBudgetYear(element, seenSubHeads);
        element.YEAR = yr;
        element.PROJECT_YEAR = yr;
        return element;
      });
      taggedItems.forEach(element => {
        if (element.ITEM_TYPE == 'Non Recurring') {
          this.griddata.push(element);
        }
      });
      taggedItems.forEach(element => {
        if (element.ITEM_TYPE == 'Recurring') {
          this.griddata.push(element);
        }
      });
      this.syncBudgetSummary();
      this.proposeDoc = data.proposalAttachment
      console.log("proposalAttachment", this.proposeDoc)
      this.tableattach = data.tableattach
      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,
        'DEPT_COMMENT': data.DEPT_COMMENT,
        'HOD_COMMENT': data.HOD_COMMENT,
        'GRIDDATA': this.griddata,
        'TABLE_COMMENT': data.TABLE_COMMENT,
        'SANCTION_YEAR_AMOUNT': data.sancamount.length == 0 ? 0.00 : data.sancamount[0].SANCTION_YEAR_AMOUNT
      })
      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })
      this.imageObject1 = []
      this.selectedImgArrayDetails1 = []

      for (const [key, value] of Object.entries(data.proposalAttachment)) {

        let selectedObj1 = {};
        let id = data.proposalAttachment[key].DOC_CODE;
        selectedObj1[id] = withFileToken(environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH);
        this.selectedImagePreview1 = selectedObj1[id];
        this.imageObject1.push(selectedObj1)
        this.selectedImgArrayDetails1.push(selectedObj1);
      }
    })
  }

  public getData(value): void {
    let el: HTMLElement = this.myDiv.nativeElement;
    el.click();
    this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.ajax.reload()
    });
  }
  // method for add data in html grid
  AddgridData() {
    const formVal = this.angForm.value;
    var object = {
      startTravelPlan: formVal.startTravelPlan,
      EndTravelPlan: formVal.EndTravelPlan,
      Local: formVal.Local,
      ApproxExp: formVal.ApproxExp,
    };

    if (formVal.startTravelPlan == "" || formVal.startTravelPlan == null) {
      Swal.fire("info!", "Please Insert Mandatory Record for Start Travel Plan!", "info");

    }
    else if (formVal.EndTravelPlan == "" || formVal.EndTravelPlan == null) {
      Swal.fire("info!", "Please Insert Mandatory Record for End Travel Plan!", "info");

    }
    else if (formVal.Local == "" || formVal.Local == null) {
      Swal.fire("info!", "Please Insert Mandatory Record for Mode of Travelling!", "info");

    }
    else if (formVal.ApproxExp == "" || formVal.ApproxExp == null) {
      Swal.fire("info!", "Please Insert Mandatory Record for Approx Expenditure!", "info");

    }
    else {
      this.griddata.push(object);
    }
    this.resetgriddata();
  }

  // method for edit data in html grid
  editgrid(id) {
    this.gridIndex = id;
    this.gridID = this.griddata[id].id;
    this.nomineeTrue = true;
    this.showbtn = false;
    this.updateshowbtn = true;
    this.editbutton = true;
    this.angForm.patchValue({
      startTravelPlan: this.griddata[id].startTravelPlan,
      EndTravelPlan: this.griddata[id].EndTravelPlan,
      Local: this.griddata[id].Local,
      ApproxExp: this.griddata[id].ApproxExp,
    });
  }

  // method for update data in html grid
  updategridData() {
    let index = this.gridIndex;
    this.showbtn = false;
    this.updateshowbtn = true;
    const formVal = this.angForm.value;
    var object = {
      startTravelPlan: formVal.startTravelPlan,
      EndTravelPlan: formVal.EndTravelPlan,
      Local: formVal.Local,
      ApproxExp: formVal.ApproxExp,
      id: this.gridID
    }
    this.griddata[index] = object;
    this.resetgriddata();
    this.showbtn = true;
    this.updateshowbtn = false;
  }

  // method for delete data in html grid
  deletegriddatabyid(id) {
    this.griddata.splice(id, 1)
  }

  // method for resset data in html grid
  resetgriddata() {
    this.angForm.controls['startTravelPlan'].reset();
    this.angForm.controls['EndTravelPlan'].reset();
    this.angForm.controls['Local'].reset();
    this.angForm.controls['ApproxExp'].reset();
  }
  // method for approve

  approve() {
    debugger
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    if (!formVal.CHANN_COMMENT || formVal.CHANN_COMMENT.trim() === '') {
      Swal.fire('Warning!', 'Please Enter Comment!', 'warning');
      return;
    }
    let dataToSend: any
    if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {
      dataToSend = {
        TRAN_NO: this.id,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        EMP_NAME: result.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        APPROVED_LAST_PRIORITY: this.ngRoleMaster != null ? this.ngRoleMaster : this.approvedLastPriority,
        TRAN_TYPE_CODE: 1,
        SENDER_EMAIL: result.EMAIL,
      }
    } else {
      dataToSend = {
        TRAN_NO: this.id,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        EMP_NAME: result.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        SENDER_EMAIL: result.EMAIL,
      }
    }

    this.datereq = true
    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      if (dataToSend.Priority == 9 && dataToSend.APPROVED_LAST_PRIORITY != null) {
        this._approved.approve(dataToSend).subscribe(data1 => {
          flowSuccess('चॅनेल मंजुरी नोंदवली', channelApprovedText('proposal', this.ngRoleMaster != null ? this.ngRoleMaster : this.approvedLastPriority));
          this.router.navigateByUrl("/MyProjectProposal/deptApproval");
          this.formSubmitted = false;
          //  alert("mail sent...")

          // let userdata = await this.MSTEMPROLEDEFINERepository.createQueryBuilder('user')
          //   .leftJoinAndSelect('user.employeeid', 'employeeid')
          //   .where("user.EmpRoleID = :code", { code: 10 })
          //   .getOne()

          // const filePathName = path.resolve(__dirname, './template/superintendentapprovedemail.ejs');
          // const htmlString = fs.readFileSync(filePathName).toString();

          // const ejsData = await ejs.render(htmlString, data2, function (res, req) {
          //   res.render('', data2)
          // });
          // this._MailService.sendMail(ejsData, data.SENDER_EMAIL, userdata.employeeid['EMAIL'])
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
              Swal.fire('Warning!', 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.', 'warning');   // was: a "Success" message even though the server failed
              this.router.navigateByUrl("/MyProjectProposal/deptApproval");
            }
            else if (error.error.statusCode == 404) {

            }
            else {
              console.log(error)
            }
          })
      } else if (dataToSend.Priority > 9) {
        this._approved.approve(dataToSend).subscribe(data1 => {
          flowSuccess('चॅनेल मंजुरी नोंदवली', channelApprovedText('proposal', this.ngRoleMaster != null ? this.ngRoleMaster : this.approvedLastPriority));
          this.router.navigateByUrl("/MyProjectProposal/deptApproval");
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
              Swal.fire('Warning!', 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.', 'warning');   // was: a "Success" message even though the server failed
              this.router.navigateByUrl("/MyProjectProposal/deptApproval");
            }
            else if (error.error.statusCode == 404) {

            }
            else {
              console.log(error)
            }

          })
      } else {
        Swal.fire('Warning!', 'Please Fill Approval Priority', 'warning');
      }

    }

  }
  // method for reject
  reject() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;

    if (!formVal.CHANN_COMMENT || formVal.CHANN_COMMENT.trim() === '') {
      Swal.fire('Warning!', 'Please Enter Comment!', 'warning');
      return;
    }
    const dataToSend = {
      TRAN_NO: this.id,
      EMP_CODE: result.EMP_CODE,
      Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
      EMP_ROLE_NAME: result.employee[0].empRole.NAME,
      EMP_NAME: result.NAME,
      role: result.employee[0].empRole.CODE,
      DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
      USER_NAME: result.USERNAME,
      CHANN_COMMENT: formVal.CHANN_COMMENT,
      SENDER_EMAIL: result.EMAIL,
    }
    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._approved.reject(dataToSend).subscribe(data1 => {
        flowSuccess('चॅनेल मध्ये नाकारले', channelRejectedText('proposal'));
        this.router.navigateByUrl("/MyProjectProposal/deptApproval");
        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: '',
              text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',

              icon: 'warning',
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
  // method for open car mode
  carmode($event) {
    this.isCarform = true
  }

  // Reset Function for reset form
  resetForm() {
    this.createForm();
    this.formSubmitted = false;
    this.selectedDuration = null;
    this.resetgriddata();
    this.griddata = []
    this.ngduration = null
    this.ngDepartment = null
    this.ngschemename = null
    this.ngfundAgency = null
    this.ngduration = null
    this.ngselectHead = null
    this.ngselectSubHead = null
    this.ngduration = null
    this.angForm.controls["department"].reset();
    this.angForm.controls["schemeName"].reset();
    this.angForm.controls["fundAgency"].reset();
    this.angForm.controls["duration"].reset();
  }


  decimalAllContent($event) {
    let value = Number($event.target.value);
    let data = value.toFixed(2);
    $event.target.value = data;
  }

  ngOnDestroy(): void { }
  ngAfterViewInit(): void { }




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

  urlMap4: SafeResourceUrl
  viewImagePreview1(ele: any, id: any) {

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

            this.urlMap4 = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);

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


      this.isImgPreview = false;
      this.selectedImagePreview = '';
    }
  }

  documentUrl = this.url + '/'
  proposeDoc = []
  urlMap1: SafeResourceUrl
  urlMap7: SafeResourceUrl
  viewImagePreviewdata(ele, CODE) {
    debugger

    this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

  viewImagePreviewdata1(ele, CODE) {
    this.urlMap7 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }


  addhyphen(data, index) {

    let date = new Date().getFullYear() + 1;
    let result = Number(data);
    if (result > date) {
      Swal.fire("Warning!", "please enter valid Year ", "warning");

    }
    else {
      if (data.length == 4) {

        result += 1;
        this.ngfinyear = data + "-" + result;
      }

    }
  }

  Backtoapproval() {
    this.router.navigate(['/MyProjectProposal/approvedProposal']);
  }

  submitbudgetHead($event) {

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      budgetData: this.budgetData,
      'USER_NAME': result.USERNAME,
      'YEAR': formVal.YEAR,
      'SANCTION_YEAR_AMOUNT': formVal.SANCTION_YEAR_AMOUNT,
      'FUNDING_AGENCY_CODE': this.ngfundAgency,
      'SCHEME_CODE': this.ngschemename,
      'DEPARTMENT_CODE': this.ngDepartment,
      'EMP_CODE': this.employee_code

    }
    this._approved.postBudgetData(dataToSend).subscribe(
      (data1) => {
        Swal.fire("Success!", "Budget Distribution Added Successfully !", "success");
        this.router.navigate(['/MyProjectProposal/approvedProposal']);
        this.formSubmitted = false;
      },
      (error) => {
        if (error.error.statusCode == 500) {
          Swal.fire({
            title: "",
            text: "Server connection issue error code 500",
            icon: "error",
            confirmButtonColor: "#229954",
            confirmButtonText: "OK",
          });
        } else if (error.error.statusCode == 404) {
          Swal.fire({
            title: "",
            // text: "Work in progress",
            text: "Failed to load resource: the server responded with a status of 404 (Not Found)",
            icon: "info",
            // icon: "error",
            confirmButtonColor: "#229954",
            confirmButtonText: "OK",
          });
        } else {
          console.log(error);
        }
      }
    );
  }


  setAmountData(data, index, CODE) {

    if (this.budgetData[index].hasOwnProperty('ITEM_SANC_COST')) {
      this.budgetData[index].Amount = data.target.value;
      this.budgetData[index].CODE = CODE;
    } else {
      this.budgetData[index]['ITEM_SANC_COST'] = data.target.value;
    }
  }

  setAmountData1(data, index) {
    if (this.budgetData[index].hasOwnProperty('PURCHASE_END_DATE')) {
      this.budgetData[index].duration = data.target.value;
    } else {
      this.budgetData[index]['PURCHASE_END_DATE'] = data.target.value;
    }
  }
  financeYear
  checkYear(data) {
    let finYear
    var sysDate = new Date()
    var year = sysDate.getFullYear();
    var month = new Date().getMonth();
    month > 2 ? finYear = year : finYear = year - 1
    let yr = finYear + 1
    this.financeYear = finYear + '-' + yr
    if (this.financeYear != data) {
      Swal.fire('Info', 'Please Enter Current Year', 'info');
      this.angForm.controls['YEAR'].reset();
    } else if (this.financeYear == data) {
      this.budgetData.forEach(element => {
        if (element.prosanctionedbudget.find(data1 => data1['YEAR'] == data)) {
          Swal.fire('Info', 'This year is already exists', 'info');
          this.angForm.controls['YEAR'].reset();
        }

      });



    }
  }

  clickme() {

    this.budgetDataHead.forEach(element => {
    });
    if (this.angForm.controls['YEAR'].value != null && this.angForm.controls['SANCTION_YEAR_AMOUNT'].value) {
      let data = this.angForm.controls['YEAR'].value;
      let str = "Sanctioned Amount of " + data
      this.budgetDataHead.push(str)
      this.tabledata = true
      this.clickButton = true
    } else {
      Swal.fire('Info', 'Please Fill Year And Sanction Amount', 'info');
      this.angForm.controls['YEAR'].reset();
    }

  }

  viewImagePreviewdata2(ele, CODE) {
    this.urlMap3 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

  urlMap5: SafeResourceUrl
  viewImagePreviewdata5(ele, CODE) {
    this.urlMap5 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

  calculateamt($event) {
    let value = Number($event.target.value);
    let res = 0
    this.budgetData.forEach(element => {
      if (element.ITEM_SANC_COST == undefined) {
        res = 0 + Number(res)
      } else {
        res = Number(element.ITEM_SANC_COST) + Number(res)
      }

    });
    this.angForm.patchValue({
      total: (Number(res)).toFixed(2)
    })
  }

  printPage() {


    const url = this.router.serializeUrl(
      this.router.createUrlTree([`/fundingproposal/printForm/` + this.id])
    );
    // window.open(environment.base_url1 + url);

    this.router.navigate([`/fundingproposal/printForm/` + this.id]);
  }
}

