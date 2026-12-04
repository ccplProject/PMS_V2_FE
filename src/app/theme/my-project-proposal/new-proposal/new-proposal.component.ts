import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, ViewChild, } from "@angular/core";
// 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
// import { ReactiveFormsModule } from '@angular/forms'; 
// import for ng select
import { NgSelectConfig } from "@ng-select/ng-select";
//import  for swal msgs
import Swal from "sweetalert2";

import { Observable } from "rxjs";
//import Used to Call API
import { HttpClient } from "@angular/common/http";
//import for routing
import { ActivatedRoute, NavigationEnd, Router, RouterLink, } from "@angular/router";

//import for API
import { environment } from "../../../../environments/environment";
// service file
import { NewProposalService } from "./new-proposal.service";
import { IOption } from "ng-select";
import { Subscription } from 'rxjs';
import { Subject } from "rxjs";

// Dropdown Service file
import { first, map } from "rxjs/operators";
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import moment from "moment";
import { isYearOneLocked, checkProjectYearLock } from 'src/app/shared/project-lock.util';

import { withFileToken } from 'src/app/shared/file-url';
import { flowSuccess, MENU } from 'src/app/shared/flow-message';
// For fetching values from backend
interface NewProposal {
  id: number;
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  proposedAmt: string;
  ITEM_TYPE: string;
  ITEM_HEAD_CODE: string;
  ITEM_SUB_HEAD_CODE: string;
  ITEM_QTY: string;
  ITEM_COST: string;
  uploadSynopsis: string;
  consentletter: string;
  endorsementletter: string;
  forwardingletter: string;
}

@Component({
  selector: "app-new-proposal",
  templateUrl: "./new-proposal.component.html",
  styleUrls: ["./new-proposal.component.scss"],
})
export class NewProposalComponent implements OnInit {
  // 
  @Input() childMessage: string;

  //input field autofocus
  @ViewChild("autofocus") myInputField: ElementRef;
  // api
  url = environment.base_url;
  // variable for validation of form
  formSubmitted = false;

  // Created Form Group
  angForm: UntypedFormGroup;

  // variable for date
  datemax: string;

  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  newbtnShow: boolean = false;
  document
  ProposalData: any;

  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },
  ];


  //variables for html grid 
  gridID: number;
  gridIndex: number;
  griddata = [];

  // Year dropdown for Budget Distribution
  budgetYears = [
    { id: 1, name: "1st Year" },
    { id: 2, name: "2nd Year" },
  ];
  selectedBudgetYear: number = 1;

  get filteredGridData(): any[] {
    if (!this.griddata || this.griddata.length === 0) {
      return [];
    }
    return this.griddata.filter(item => {
      const yr = Number(item.YEAR || item.PROJECT_YEAR || 1);
      return yr === Number(this.selectedBudgetYear);
    });
  }

  getYearTotal(year: number): number {
    if (!this.griddata || this.griddata.length === 0) {
      return 0;
    }
    let sum = 0;
    this.griddata.forEach(item => {
      const yr = Number(item.YEAR || item.PROJECT_YEAR || 1);
      if (yr === year) {
        sum += Number(item.ITEM_COST) || 0;
      }
    });
    return sum;
  }

  getGrandTotal(): number {
    if (!this.griddata || this.griddata.length === 0) {
      return 0;
    }
    let sum = 0;
    this.griddata.forEach(item => {
      sum += Number(item.ITEM_COST) || 0;
    });
    return sum;
  }

  cleanName(name: string): string {
    if (!name) return "";
    return name.replace(/\s*(\(|\[)(?:1st|2nd|3rd|\d+th|Year[- ]?\d+|Y\d+)[^\]\)]*(\)|\])/gi, '').trim();
  }

  get combinedSummary(): any[] {
    if (!this.griddata || this.griddata.length === 0) {
      return [];
    }
    const map = new Map<string, { name: string; type: string; year1: number; year2: number; total: number }>();
    for (const item of this.griddata) {
      const cleanSubName = this.cleanName(item.ITEM_SUB_HEAD_NAME || item.ITEM_HEAD_NAME || item.ITEM_TYPE);
      const key = `${item.ITEM_TYPE}_${item.ITEM_SUB_HEAD_CODE || cleanSubName}`;
      const cost = Number(item.ITEM_COST) || 0;
      const yr = Number(item.YEAR || item.PROJECT_YEAR || 1);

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
      } else if (yr === 2) {
        entry.year2 += cost;
      }
      entry.total += cost;
    }
    return Array.from(map.values());
  }

  onBudgetYearChange(event?: any) {
    if (event && event.id !== undefined) {
      this.selectedBudgetYear = Number(event.id);
    }
    if (this.selectedBudgetYear === 1 && this.ProposalData && isYearOneLocked(this.ProposalData)) {
      Swal.fire({
        icon: 'info',
        title: 'Year 1 लॉक आहे',
        text: '१ वर्षाची मुदत संपल्यामुळे किंवा पहिला हप्ता क्लिअर झाल्यामुळे Year 1 चा डेटा लॉक आहे. आपण केवळ Year 2 मध्ये नोंदी करू शकता.',
        confirmButtonText: 'समजले',
        confirmButtonColor: '#3b82c4'
      });
    }
    if (this.updateshowbtn) {
      this.showbtn = true;
      this.updateshowbtn = false;
      this.gridIndex = null;
      this.gridID = null;
      this.gridTrue = false;
      this.resetgriddata();
    }
    this.updateTotals();
  }

  updateTotals() {
    const yrTotal = this.getYearTotal(this.selectedBudgetYear);
    this.angForm.patchValue({
      total: yrTotal.toFixed(2)
    });
  }


  showbtn: boolean = true;
  updateshowbtn: boolean = false;
  editbutton: boolean;


  selectedImagePreview: string = "";
  selectedImagePreviewEndorsement: string = "";
  selectedImagePreviewConsent: string = "";
  selectedImagePreviewSynopsis: string = "";
  showImage: boolean = false;
  showImage1: boolean = false;
  showImage2: boolean = false;
  showImage3: boolean = false;
  imgBase64: any;

  hideElement: boolean = false;


  file: string;
  gridTrue: boolean;
  url1: any

  uploadSynopsisiconview: boolean = true
  consentlettericonview: boolean = true
  endorsementlettericonview: boolean = true
  forwardinglettericonview: boolean = true

  synopsis: any

  selectedOption = "3";
  isDisabled = true;
  characters: Array<IOption>;
  selectedCharacter = "3";
  timeLeft = 5;
  private dataSub: Subscription = null;


  //dropdown ngModel variables
  ngduration: any = null
  ngDepartment: any = null
  ngschemename: any = null
  ngfundAgency: any = null
  ngselectHead: any = null
  ngselectSubHead: any = null
  fundAgencyname: any[];
  compareAgency = (a: any, b: any): boolean => {
    if (a == null || b == null) return false;
    const valA = (typeof a === 'object' && a.value !== undefined) ? a.value : a;
    const valB = (typeof b === 'object' && b.value !== undefined) ? b.value : b;
    return valA == valB;
  };

  // Custom search filter for scheme name (supports standard search, initials/acronym like RSS for Research Streghtn Scheme, etc.)
  customSchemeSearchFn = (term: string, item: any): boolean => {
    if (!term || !term.trim()) {
      return true;
    }
    if (!item) {
      return false;
    }

    const rawLabel = (item.label || item.NAME || item.name || (typeof item === 'string' ? item : '')).toString();
    if (!rawLabel) {
      return false;
    }

    const searchTerm = term.trim().toLowerCase();
    const searchLabel = rawLabel.trim().toLowerCase();

    // 1. Direct substring match (standard search: e.g. "research", "streghtn", "scheme")
    if (searchLabel.includes(searchTerm)) {
      return true;
    }

    // Match by code/value if present
    if (item.value !== undefined && item.value !== null && item.value.toString().toLowerCase().includes(searchTerm)) {
      return true;
    }

    // 2. Multi-word search (e.g. "res str" matches "Research Strengthening")
    const termTokens = searchTerm.split(/\s+/).filter(t => t.length > 0);
    if (termTokens.length > 1 && termTokens.every(tok => searchLabel.includes(tok))) {
      return true;
    }

    // 3. Compact match (ignoring spaces, dashes, punctuation, e.g. "researchstrengthening")
    const cleanTerm = searchTerm.replace(/[^a-z0-9]/g, '');
    const cleanLabel = searchLabel.replace(/[^a-z0-9]/g, '');
    if (cleanTerm && cleanLabel.includes(cleanTerm)) {
      return true;
    }

    // 4. Shortcut / Acronym match (e.g. "RSS" for "Research Streghtn Scheme" or "Research Strengthening Scheme")
    if (cleanTerm.length > 0) {
      const words = rawLabel.split(/[^a-zA-Z0-9]+/).filter(w => w.length > 0);

      if (words.length > 0) {
        // Initials of all words (e.g. "rss")
        const initials = words.map(w => w[0].toLowerCase()).join('');

        if (initials === cleanTerm || initials.startsWith(cleanTerm) || initials.includes(cleanTerm)) {
          return true;
        }

        // Initials excluding common stop words (e.g. "of", "and", "for", "in", "the", "to", "on")
        const stopWords = new Set(['of', 'and', 'for', 'in', 'the', 'to', 'on', 'at', 'by', 'with', 'a', 'an']);
        const sigWords = words.filter(w => !stopWords.has(w.toLowerCase()));
        if (sigWords.length > 0) {
          const sigInitials = sigWords.map(w => w[0].toLowerCase()).join('');
          if (sigInitials === cleanTerm || sigInitials.startsWith(cleanTerm) || sigInitials.includes(cleanTerm)) {
            return true;
          }
        }

        // Subsequence match on initials (e.g. letters in cleanTerm match the sequence of initials)
        if (cleanTerm.length >= 2) {
          let pIdx = 0;
          for (let i = 0; i < initials.length && pIdx < cleanTerm.length; i++) {
            if (cleanTerm[pIdx] === initials[i]) {
              pIdx++;
            }
          }
          if (pIdx === cleanTerm.length) {
            return true;
          }
        }
      }

      // Check uppercase characters in label (e.g. "DST-PURSE", "SERB-CRG")
      const upperLetters = (rawLabel.match(/[A-Z0-9]/g) || []).join('').toLowerCase();
      if (upperLetters && (upperLetters.startsWith(cleanTerm) || upperLetters.includes(cleanTerm))) {
        return true;
      }
    }

    return false;
  };
  duration: any[];
  departmentname: any[];
  schemename: any[];
  selectHead: any[];
  selectSubHead: any[];
  selectedType
  code: any = null
  obj: any = null
  updateID: any;
  dtElement: any;
  myDiv: any;
  data
  id
  name
  documentMaster = [
    { label: "Final Sanction Letter", value: 12, name: 1 },
    { label: "Final Project Proposal", value: 2, name: 1 },
    { label: "Other document", value: 7, name: 1 },
    { label: "Endorsement", value: 3, name: 1 }
  ];
  isImgPreview: boolean = false
  documentMaster1 = []
  onlynewproposal: boolean = true;
  newProposalfalse: boolean = false;
  showFields: boolean = false;
  constructor(
    private fb: UntypedFormBuilder,
    public router: Router,
    private config: NgSelectConfig,
    private _newProposal: NewProposalService,
    private http: HttpClient,
    private route: ActivatedRoute,

    // for dropdown
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public _documentDropdown: DocumentDropdownService,
    public sanitizer: DomSanitizer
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
  }

  ngOnInit(): void {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    if (result) {
      this.name = result.NAME;
      if (result.department) {
        this.ngDepartment = result.department.CODE;
      }
    }
    if (this.id !== undefined && this.id !== null) {
      this.showButton = false;
      this.updateShow = true;
      this.newbtnShow = true;
    } else {
      this.showButton = true;
      this.updateShow = false;
      this.newbtnShow = false;
    }
    this.createForm();

    this._DepartmentDropdown.getdepartmentList().pipe(first()).subscribe((data) => {
      this.departmentname = data;
    });

    this._SchemeDropdown.getschemeList().pipe(first()).subscribe((data) => {
      this.schemename = data;
      if (this.id === undefined) {
        const defaultScheme = this.schemename.find(x =>
          x.value === 16 || (x.label && x.label.toUpperCase().includes('RESEARCH STRE'))
        );
        if (defaultScheme) {
          const val = defaultScheme.value !== undefined ? defaultScheme.value : 16;
          this.ngschemename = val;
          this.angForm.patchValue({
            schemeName: val
          });
        }
      }
    });

    this._FundingAgencyDropdown.getfundingAgencyList().pipe(first()).subscribe((data) => {
      this.fundAgencyname = data;
      if (this.id === undefined) {
        const defaultAgency = this.fundAgencyname.find(x =>
          x.value === 26 || (x.label && x.label.toUpperCase().includes('SHIVAJI UNIVERSITY'))
        );
        if (defaultAgency) {
          const val = defaultAgency.value !== undefined ? defaultAgency.value : 26;
          this.ngfundAgency = val;
          this.angForm.patchValue({
            fundAgency: val
          });
        }
      }
    });

    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {
      let filtered = [];
      const docLabelMap: { [key: number]: string } = {
        12: "Final Sanction Letter",
        10: "Final Sanction Letter",
        2: "Final Project Proposal",
        7: "Other document",
        3: "Endorsement"
      };
      data.forEach(element => {
        if (element.name == 1) {
          filtered.push({
            ...element,
            label: docLabelMap[element.value] || (element.label ? element.label.trim() : element.label)
          });
        }
      });
      if (filtered.length > 0) {
        // Desired order: Final Sanction Letter (12/10), Final Project Proposal (2), Other document (7), Endorsement (3)
        const desiredOrder = [12, 10, 2, 7, 3];
        filtered.sort((a, b) => {
          let iA = desiredOrder.indexOf(a.value);
          let iB = desiredOrder.indexOf(b.value);
          if (iA === -1) iA = 999;
          if (iB === -1) iB = 999;
          return iA - iB;
        });
        this.documentMaster = filtered;
      }
    });

    this._newProposal.getData().pipe(first()).subscribe((data) => {
      this.selectHead = data;
    });
  }

  getcode(event) {
    this.ngselectSubHead = null
    this._newProposal.getDatasubitem(event.CODE).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
    });
  }

  // Method to handle validation of form
  createForm() {
    this.angForm = this.fb.group({
      name: ["", [Validators.pattern, Validators.required]],
      department: ["", [Validators.pattern, Validators.required]],
      schemeName: ["", [Validators.pattern, Validators.required]],
      projectTitle: ["", [Validators.pattern, Validators.required]],
      fundAgency: ["", [Validators.pattern, Validators.required]],
      duration: ["", [Validators.pattern, Validators.required, Validators.min(1), Validators.max(100)]],
      proposedAmt: ["", [Validators.pattern, Validators.required]],
      ITEM_TYPE: [""],
      ITEM_HEAD_CODE: [""],
      ITEM_SUB_HEAD_CODE: [""],
      ITEM_QTY: [""],
      ITEM_COST: [""],
      demofile: [""],
      total: [""],
    });
    this.angForm.controls['department'].disable()
  }

  //Method for submit
  submit(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    if (this.angForm.valid) {
      const formVal = this.angForm.value;

      const proposedMax = Number(formVal.proposedAmt || 0);
      const gridTotal = this.griddata.reduce((sum, it) => sum + Number(it.ITEM_COST || 0), 0);
      if (proposedMax > 0 && gridTotal > proposedMax) {
        Swal.fire({
          icon: 'warning',
          title: 'मर्यादा ओलांडली!',
          text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
          confirmButtonText: 'ठीक आहे',
          confirmButtonColor: '#e0a030'
        });
        return;
      }
      const dataToSend = {
        'TRAN_TYPE': result.employee[0].empRole.mstDocFlowMasterRole[0].mstDocFlowMaster.CODE,
        'SHORT_NAME': formVal.name,
        'EMP_CODE': result.EMP_CODE,
        'SENDER_EMAIL': result.EMAIL,
        'DEPT_CODE': this.ngDepartment,
        'SCHEME_CODE': (this.ngschemename && typeof this.ngschemename === 'object' && this.ngschemename.value)
          ? this.ngschemename.value
          : (formVal.schemeName && typeof formVal.schemeName === 'object' && formVal.schemeName.value)
          ? formVal.schemeName.value
          : (this.ngschemename || formVal.schemeName),
        'PROJECT_NAME': formVal.projectTitle.toUpperCase(),
        'AGENCY_CODE': (this.ngfundAgency && typeof this.ngfundAgency === 'object' && this.ngfundAgency.value) 
          ? this.ngfundAgency.value 
          : (formVal.fundAgency && typeof formVal.fundAgency === 'object' && formVal.fundAgency.value)
          ? formVal.fundAgency.value 
          : (this.ngfundAgency || formVal.fundAgency),
        'PROJECT_PERIOD': Number(this.selectedDuration),
        'TRAN_AMOUNT': formVal.proposedAmt,
        'USER_NAME': result.USERNAME,
        'GRIDDATA': this.griddata,
        'Document': this.imageObject,
      };
      this._newProposal.postData(dataToSend).subscribe(
        (data1) => {
          flowSuccess('प्रस्ताव सबमिट झाला', `आता हा <b>HOD</b> कडे गेला आहे. त्यांना तो ${MENU.proposalPending} मेन्यूमध्ये दिसेल. तुमचा प्रस्ताव कुठे आहे ते ${MENU.proposalProgress} मध्ये पाहता येईल. HOD ने नाकारला तर तो तुम्हाला ${MENU.proposalRejectHod} मध्ये दिसेल.`);
          this.router.navigate(['/MyProjectProposal/pendingApproval']);
          this.formSubmitted = false;
        },
        (error) => {
          if (error.error.statusCode == 500) {
            Swal.fire({
              title: "",
              // text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
              // icon: "error",
              text: "The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.",   // was: "Propsal Submitted Successfully !" (shown even for a server error)
              icon: 'warning',
              confirmButtonColor: "#229954",
              confirmButtonText: "OK",
            });
            this.router.navigate(['/MyProjectProposal/pendingApproval']);

          } else if (error.error.statusCode == 404) {
            Swal.fire({
              title: "",

              text: "Failed to load resource: the server responded with a status of 404 (Not Found)",
              icon: "info",

              confirmButtonColor: "#229954",
              confirmButtonText: "OK",
            });
          } else {
            console.log(error);
          }
        }
      );
      this.name = result.NAME
      this.ngDepartment = result.department.CODE
      this.griddata = [];
    }

    //To clear form
    this.resetForm();
    this.document = []
    this.ngDepartment = null
    this.ngschemename = null
    this.ngfundAgency = null
    this.ngduration = null
    this.ngselectHead = null
    this.ngselectSubHead = null
    this.griddata = []
    this.formSubmitted = false;
  }

  pendingapproval(childMessage) {
    this.router.navigate(['/MyProjectProposal/newProposal']);
    this.showButton = false;
    this.updateShow = true;
    this.editClickHandler(childMessage);
  }

  public getData(value): void {
    let el: HTMLElement = this.myDiv.nativeElement;
    el.click();
    this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.ajax.reload()
    });
  }

  showdata: boolean = false
  AddDate
  ShowReject: boolean = false
  ngrejectdata
  editClickHandler(TRAN_NO) {
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
      this.onlynewproposal = true;
      this.showButton = false;
      this.newbtnShow = true;

      if (data.HOD_APPROVAL == 2) {
        this.ShowReject = true
        this.ngrejectdata = data.HOD_COMMENT
      }

      if (data.CHANNEL_APPROVAL_ALLOCATION == 1 || data.HOD_APPROVAL == 1) {
        this.updateShow = false;
      } else {
        this.updateShow = true;
      }
      this.updateID = data.TRAN_NO;
      this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');

      const seenSubHeads = new Map<string, number>();
      data.proposedBudget.forEach(element => {
        let yr = 1;
        const rawName = (element.ITEM_SUB_HEAD_NAME || element.ITEM_HEAD_NAME || '').toString();

        if (element.PROJECT_YEAR) {
          yr = Number(element.PROJECT_YEAR);
        } else if (element.YEAR) {
          if (element.YEAR == 2 || String(element.YEAR).toLowerCase().includes('second') || String(element.YEAR).toLowerCase().includes('2nd') || String(element.YEAR).includes('2')) {
            yr = 2;
          } else {
            yr = 1;
          }
        } else if (/2nd Year|Year[- ]?2|Y2/i.test(rawName)) {
          yr = 2;
        } else if (/1st Year|Year[- ]?1|Y1/i.test(rawName)) {
          yr = 1;
        } else if (/3rd Year|Year[- ]?3|Y3/i.test(rawName)) {
          yr = 3;
        } else {
          // Fallback for legacy items without year tag:
          // If the same subhead is seen multiple times in proposedBudget, successive ones belong to next year!
          const key = `${element.ITEM_TYPE}_${element.ITEM_SUB_HEAD_CODE || this.cleanName(element.ITEM_SUB_HEAD_NAME)}`;
          const count = seenSubHeads.get(key) || 0;
          yr = count + 1;
          seenSubHeads.set(key, yr);
        }

        element.YEAR = yr;
        element.PROJECT_YEAR = yr;
        element.YEAR_NAME = yr === 1 ? '1st Year' : (yr === 2 ? '2nd Year' : `${yr}th Year`);
        this.griddata.push(element);
      });
      this.selectedBudgetYear = 1;
      this.updateTotals();

      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,
      });
      this.ngfundAgency = data.AGENCY_CODE;
      this.ngschemename = data.SCHEME_CODE;

      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })

      this.imageObject = []
      this.selectedImgArrayDetails = []

      if (data.proposalAttachment) {
        for (const [key, value] of Object.entries(data.proposalAttachment)) {
          let selectedObj = {};
          let id = data.proposalAttachment[key].DOC_CODE;
          selectedObj[id] = withFileToken(environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH);
          this.selectedImagePreview = selectedObj[id];
          this.imageObject.push(selectedObj)
          this.selectedImgArrayDetails.push(selectedObj);
        }
      }

      if (data.fundingAgencyAttach && Array.isArray(data.fundingAgencyAttach)) {
        for (const item of data.fundingAgencyAttach) {
          if (item && item.ATTACH_PATH) {
            let selectedObj = {};
            let id = item.DOC_CODE || 12;
            selectedObj[id] = withFileToken(environment.base_url + '/' + item.ATTACH_PATH);
            this.imageObject.push(selectedObj);
            this.selectedImgArrayDetails.push(selectedObj);
          }
        }
      }

      if (data.tableattach && Array.isArray(data.tableattach)) {
        for (const item of data.tableattach) {
          if (item && item.ATTACH_PATH) {
            let selectedObj = {};
            let id = item.DOC_CODE || 12;
            selectedObj[id] = withFileToken(environment.base_url + '/' + item.ATTACH_PATH);
            this.imageObject.push(selectedObj);
            this.selectedImgArrayDetails.push(selectedObj);
          }
        }
      }
    })
  }

  //Method for update data 
  updateData() {
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    let data = this.angForm.value;
    data['TRAN_NO'] = this.updateID;
    data['GRIDDATA'] = this.griddata,
      data['TRAN_TYPE'] = 1,
      data['TRAN_SUBTYPE'] = 1,
      data['SHORT_NAME'] = data.name,
      data['DEPT_CODE'] = this.ngDepartment,
      data['SCHEME_CODE'] = (this.ngschemename && typeof this.ngschemename === 'object' && this.ngschemename.value)
        ? this.ngschemename.value
        : (data.schemeName && typeof data.schemeName === 'object' && data.schemeName.value)
        ? data.schemeName.value
        : (this.ngschemename || data.schemeName),
      data['PROJECT_NAME'] = data.projectTitle.toUpperCase(),
      data['AGENCY_CODE'] = (this.ngfundAgency && typeof this.ngfundAgency === 'object' && this.ngfundAgency.value) 
        ? this.ngfundAgency.value 
        : (data.fundAgency && typeof data.fundAgency === 'object' && data.fundAgency.value)
        ? data.fundAgency.value 
        : (this.ngfundAgency || data.fundAgency),
      data['PROJECT_PERIOD'] = Number(this.selectedDuration),
      data['TRAN_AMOUNT'] = data.proposedAmt,
      data['uploadSynopsis'] = data.uploadSynopsis,
      data['consentletter'] = data.consentletter,
      data['endorsementletter'] = data.endorsementletter,
      data['forwardingletter'] = data.forwardingletter,
      data['Document'] = this.imageObject,
      data['USER_NAME'] = result.USERNAME,
      data['delgriddata'] = this.delgriddata
    this._newProposal.updateData(data).subscribe(() => {
      this.router.navigateByUrl("/MyProjectProposal/pendingApproval");
      Swal.fire('Success!', 'Proposal Updated Successfully !', 'success');
      this.showButton = true;
      this.updateShow = false;
      this.newbtnShow = false;
      this.resetForm();
    })
  }

  griddata1 = []
  //Method for add data in html grid 
  AddData() {
    const formVal = this.angForm.value;
    if (formVal.ITEM_TYPE == "" || formVal.ITEM_TYPE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for type!", "info");
      return;
    }

    if (formVal.ITEM_COST == "" || formVal.ITEM_COST == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Equipment Cost", "info");
      return;
    }

    const proposedMax = Number(formVal.proposedAmt || 0);
    const itemCostNum = Number(formVal.ITEM_COST || 0);
    const existingTotal = this.griddata.reduce((sum, it) => sum + Number(it.ITEM_COST || 0), 0);
    if (proposedMax > 0 && (existingTotal + itemCostNum) > proposedMax) {
      Swal.fire({
        icon: 'warning',
        title: 'मर्यादा ओलांडली!',
        text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
        confirmButtonText: 'ठीक आहे',
        confirmButtonColor: '#e0a030'
      });
      return;
    }

    const yearLabel = this.selectedBudgetYear == 1 ? "1st Year" : (this.selectedBudgetYear == 2 ? "2nd Year" : `${this.selectedBudgetYear}th Year`);
    const rawSubHeadName = formVal.ITEM_SUB_HEAD_CODE ? (formVal.ITEM_SUB_HEAD_CODE.NAME || "") : "";
    const cleanSubHead = this.cleanName(rawSubHeadName);
    const subHeadWithYear = cleanSubHead ? `${cleanSubHead} (${yearLabel})` : "";

    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: formVal.ITEM_HEAD_CODE ? formVal.ITEM_HEAD_CODE.CODE : null,
      ITEM_HEAD_NAME: formVal.ITEM_HEAD_CODE ? formVal.ITEM_HEAD_CODE.NAME : "",
      ITEM_SUB_HEAD_CODE: formVal.ITEM_SUB_HEAD_CODE ? formVal.ITEM_SUB_HEAD_CODE.CODE : null,
      ITEM_SUB_HEAD_NAME: subHeadWithYear,
      ITEM_QTY: formVal.ITEM_QTY,
      ITEM_COST: (Number(formVal.ITEM_COST)).toFixed(2),
      YEAR: this.selectedBudgetYear,
      PROJECT_YEAR: this.selectedBudgetYear,
      YEAR_NAME: yearLabel
    };

    this.griddata.push(object);
    this.updateTotals();
    this.resetgriddata();
  }
  temphead
  tempsubhead
  //Method for patch/apend data in html grid id wise 
  editgrid(id) {
    const currentList = this.filteredGridData;
    const targetItem = currentList[id];
    if (!targetItem) return;

    const actualIndex = this.griddata.indexOf(targetItem);
    if (actualIndex === -1) return;

    this.gridIndex = actualIndex;
    this.gridID = targetItem.CODE;
    this.gridTrue = true;
    this.showbtn = false;
    this.updateshowbtn = true;
    this.editbutton = true;

    if (targetItem.YEAR || targetItem.PROJECT_YEAR) {
      this.selectedBudgetYear = Number(targetItem.YEAR || targetItem.PROJECT_YEAR);
    }

    this.ngselectHead = targetItem.ITEM_HEAD_CODE;
    this.temphead = this.ngselectHead;

    this._newProposal.getDatasubitem(this.ngselectHead).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
      const subHeadObj = this.selectSubHead ? this.selectSubHead.find(
        x => x.CODE == targetItem.ITEM_SUB_HEAD_CODE
      ) : null;

      this.angForm.patchValue({
        ITEM_SUB_HEAD_CODE: subHeadObj
      });
    });

    const headObj = this.selectHead ? this.selectHead.find(
      x => x.CODE == targetItem.ITEM_HEAD_CODE
    ) : null;

    this.angForm.patchValue({
      ITEM_TYPE: targetItem.ITEM_TYPE,
      ITEM_HEAD_CODE: headObj,
      ITEM_QTY: targetItem.ITEM_QTY,
      ITEM_COST: (Number(targetItem.ITEM_COST)).toFixed(2),
    });
  }
  //Method for Update data in html grid id wise 
  updategridData() {
    let index = this.gridIndex;
    if (index === null || index === undefined || !this.griddata[index]) {
      return;
    }

    const formVal = this.angForm.value;

    const proposedMax = Number(formVal.proposedAmt || 0);
    const itemCostNum = Number(formVal.ITEM_COST || 0);
    const otherTotal = this.griddata.reduce((sum, it, idx) => idx === index ? sum : sum + Number(it.ITEM_COST || 0), 0);
    if (proposedMax > 0 && (otherTotal + itemCostNum) > proposedMax) {
      Swal.fire({
        icon: 'warning',
        title: 'मर्यादा ओलांडली!',
        text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
        confirmButtonText: 'ठीक आहे',
        confirmButtonColor: '#e0a030'
      });
      return;
    }

    const yearLabel = this.selectedBudgetYear == 1 ? "1st Year" : (this.selectedBudgetYear == 2 ? "2nd Year" : `${this.selectedBudgetYear}th Year`);
    const rawSubHeadName = formVal.ITEM_SUB_HEAD_CODE ? (formVal.ITEM_SUB_HEAD_CODE.NAME || "") : "";
    const cleanSubHead = this.cleanName(rawSubHeadName);
    const subHeadWithYear = cleanSubHead ? `${cleanSubHead} (${yearLabel})` : "";

    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: formVal.ITEM_HEAD_CODE ? formVal.ITEM_HEAD_CODE.CODE : null,
      ITEM_HEAD_NAME: formVal.ITEM_HEAD_CODE ? formVal.ITEM_HEAD_CODE.NAME : "",
      ITEM_SUB_HEAD_CODE: formVal.ITEM_SUB_HEAD_CODE ? formVal.ITEM_SUB_HEAD_CODE.CODE : null,
      ITEM_SUB_HEAD_NAME: subHeadWithYear,
      ITEM_QTY: formVal.ITEM_QTY,
      ITEM_COST: (Number(formVal.ITEM_COST)).toFixed(2),
      CODE: this.gridID,
      YEAR: this.selectedBudgetYear,
      PROJECT_YEAR: this.selectedBudgetYear,
      YEAR_NAME: yearLabel
    };

    this.griddata[index] = object;

    // Return to Add mode
    this.showbtn = true;
    this.updateshowbtn = false;

    // Reset edit variables
    this.gridIndex = null;
    this.gridID = null;
    this.gridTrue = false;

    // Clear form
    this.resetgriddata();
    this.updateTotals();

    console.log("update object", object);
  }
  //Method for Delete data in html grid id wise 
  deletegriddatabyid(id) {
    this.griddata.splice(id, 1);
  }

  delgriddata = []
  delgrid1(id) {
    const currentList = this.filteredGridData;
    const targetItem = currentList[id];
    if (!targetItem) return;

    const actualIndex = this.griddata.indexOf(targetItem);
    if (actualIndex > -1) {
      if (this.griddata[actualIndex].CODE) {
        this.delgriddata.push(this.griddata[actualIndex]);
      }
      this.griddata.splice(actualIndex, 1);
      this.updateTotals();
    }
  }

  //Method for Reset data in html grid 
  resetgriddata() {
    this.angForm.controls["ITEM_TYPE"].reset();
    this.angForm.controls["ITEM_HEAD_CODE"].reset();
    this.angForm.controls["ITEM_SUB_HEAD_CODE"].reset();
    this.angForm.controls["ITEM_QTY"].reset();
    this.angForm.controls["ITEM_COST"].reset();

  }

  // method for decimal digits
  decimalAllContent($event) {
    let value = Number($event.target.value);
    let data = value.toFixed(2);
    $event.target.value = data;
  }

  calculateamt($event) {
    let value = Number($event.target.value);
    let amount = Number(this.angForm.controls['proposedAmt'].value);
    if (!amount || isNaN(amount)) {
      return;
    }

    let currentGrandTotal = 0;
    this.griddata.forEach((element, idx) => {
      if (this.updateshowbtn && idx === this.gridIndex) {
        return;
      }
      currentGrandTotal += Number(element.ITEM_COST) || 0;
    });

    let res = currentGrandTotal + value;
    if (res > amount) {
      Swal.fire({
        icon: 'warning',
        title: 'मर्यादा ओलांडली!',
        text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
        confirmButtonText: 'ठीक आहे',
        confirmButtonColor: '#e0a030'
      });
      this.angForm.controls['ITEM_COST'].reset();
    }
  }
  // Reset Function
  resetForm() {
    this.createForm();
    this.formSubmitted = false;
    this.resetgriddata();
    this.griddata = [];
    this.selectedBudgetYear = 1;
    this.updateTotals();
    this.imageObject = [];

    this.ngDepartment = null;
    this.ngschemename = null;
    this.ngfundAgency = null;
    this.ngduration = null;
    this.ngselectHead = null;
    this.ngselectSubHead = null;
    this.angForm.controls["department"].reset();
    this.angForm.controls["schemeName"].reset();
    this.angForm.controls["fundAgency"].reset();
    this.angForm.controls["duration"].reset();

    if (this.fundAgencyname && this.fundAgencyname.length) {
      const defaultAgency = this.fundAgencyname.find(x =>
        x.value === 26 || (x.label && x.label.toUpperCase().includes('SHIVAJI UNIVERSITY'))
      );
      if (defaultAgency) {
        const val = defaultAgency.value !== undefined ? defaultAgency.value : 26;
        this.ngfundAgency = val;
        this.angForm.patchValue({
          fundAgency: val
        });
      }
    }

    if (this.schemename && this.schemename.length) {
      const defaultScheme = this.schemename.find(x =>
        x.value === 16 || (x.label && x.label.toUpperCase().includes('RESEARCH STRE'))
      );
      if (defaultScheme) {
        const val = defaultScheme.value !== undefined ? defaultScheme.value : 16;
        this.ngschemename = val;
        this.angForm.patchValue({
          schemeName: val
        });
      }
    }

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.name = result.NAME
    this.ngDepartment = result.department.CODE

  }

  // method for back button click
  reset() {
    this.router.navigateByUrl("/MyProjectProposal/newProposal/pendingApproval");
    // Swal.fire("info", "Work in progress!!", "info");
  }

  counter(i: number) {
    return new Array(i);
  }
  selectedDuration
  getDuration(event) {
    if (this.angForm.controls["department"] != null) {
      this.formSubmitted = false;
    }
    this.selectedDuration = event ? (event.$ngOptionLabel || event.label || event) : "";
    const months = Number(this.selectedDuration);
    if (months && months > 24) {
      const numYears = Math.ceil(months / 12);
      this.budgetYears = [];
      for (let y = 1; y <= numYears; y++) {
        const suffix = y === 1 ? '1st' : (y === 2 ? '2nd' : (y === 3 ? '3rd' : `${y}th`));
        this.budgetYears.push({ id: y, name: `${suffix} Year` });
      }
    } else {
      this.budgetYears = [
        { id: 1, name: "1st Year" },
        { id: 2, name: "2nd Year" },
      ];
    }
  }


  disabledfield() {
    this.angForm.controls["department"].disabled;
    this.angForm.controls["schemeName"].disabled;
    this.angForm.controls["fundAgency"].disabled;
    this.angForm.controls["duration"].disabled;
  }

  imageObject = new Array();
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

    // 10 MB Limit as per Meeting Decision
    const maxSizeBytes = 10 * 1024 * 1024; // 10 MB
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
  hasExistingDoc(docValue: any): boolean {
    const target = Number(docValue);
    for (const item of this.selectedImgArrayDetails || []) {
      for (const k of Object.keys(item)) {
        const numK = Number(k);
        if (numK === target || (target === 12 && numK === 10) || (target === 10 && numK === 12)) {
          return !!item[k];
        }
      }
    }
    return false;
  }

  getExistingDocName(docValue: any): string {
    const target = Number(docValue);
    for (const item of this.selectedImgArrayDetails || []) {
      for (const k of Object.keys(item)) {
        const numK = Number(k);
        if (numK === target || (target === 12 && numK === 10) || (target === 10 && numK === 12)) {
          const val = item[k];
          if (!val) return '';
          if (typeof val === 'string' && val.startsWith('data:')) {
            return 'नवीन निवडलेली फाईल (New File)';
          }
          try {
            const clean = String(val).split('?')[0];
            const parts = clean.split('/');
            return parts[parts.length - 1] || 'अपलोड केलेली फाईल';
          } catch {
            return 'अपलोड केलेली फाईल';
          }
        }
      }
    }
    return '';
  }

  urlMap: SafeResourceUrl
  viewImagePreview(ele: any, id: any) {
    this.isImgPreview = false;
    this.selectedImagePreview = '';
    this.urlMap = null;

    const targetId = Number(id);
    let foundUrl: string = null;

    for (const [key, value] of Object.entries(this.selectedImgArrayDetails)) {
      const jsonObj: any = value;

      for (const objKey of Object.keys(jsonObj)) {
        const numKey = Number(objKey);
        if (numKey === targetId || (targetId === 12 && numKey === 10) || (targetId === 10 && numKey === 12)) {
          foundUrl = jsonObj[objKey];
          break;
        }
      }
      if (foundUrl) break;
    }

    if (!foundUrl) {
      this.isImgPreview = false;
      return;
    }

    this.selectedImagePreview = foundUrl;
    this.isImgPreview = true;

    // 1. If it is already a server HTTP URL (from backend with withFileToken)
    if (typeof foundUrl === 'string' && (foundUrl.startsWith('http://') || foundUrl.startsWith('https://') || foundUrl.startsWith('/'))) {
      this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(foundUrl);
      return;
    }

    // 2. If it is a Base64 data URL
    if (typeof foundUrl === 'string' && foundUrl.startsWith('data:')) {
      try {
        const parts = foundUrl.split(',');
        if (parts.length > 1) {
          const mimeMatch = parts[0].match(/:(.*?);/);
          const mimeType = mimeMatch ? mimeMatch[1] : 'application/pdf';
          const base64Data = parts[1];
          const byteCharacters = atob(base64Data);
          const byteNumbers = new Array(byteCharacters.length);
          for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          const blob = new Blob([byteArray], { type: mimeType });
          const blobUrl = URL.createObjectURL(blob);
          this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);
        } else {
          this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(foundUrl);
        }
      } catch (error) {
        console.error('PDF Preview Error : ', error);
        this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(foundUrl);
      }
      return;
    }

    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(foundUrl);
  }

  // downloadFile() {

  //   const link = document.createElement('a');

  //   link.href = this.selectedImagePreview;

  //   if (this.selectedImagePreview.includes('application/pdf')) {
  //     link.download = 'Document.pdf';
  //   } else {
  //     link.download = 'Image.jpg';
  //   }

  //   document.body.appendChild(link);
  //   link.click();
  //   document.body.removeChild(link);
  // }


  selectedImage() {
    this.selectedImagePreview
  }


}

