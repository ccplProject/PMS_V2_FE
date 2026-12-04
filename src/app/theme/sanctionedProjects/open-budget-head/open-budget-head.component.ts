import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// for ng select
import { NgSelectConfig } from "@ng-select/ng-select";
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { OpenBudgetHeadService } from './open-budget-head.service'
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { first } from 'rxjs/operators';
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { BankDetailsDropdownService } from "../../../shared/Dropdown/BankDetails.dropdown.service";
import { BankBranchDropdownService } from "../../../shared/Dropdown/BankBranch.dropdown.service";
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectHeadDropdownService } from '../../../shared/Dropdown/SelectHead.dropdown.service';
import moment from 'moment';
import { event } from 'jquery';
import { withFileToken } from 'src/app/shared/file-url';
import { flowSuccess, MENU } from 'src/app/shared/flow-message';
// For fetching values from backend
interface ENDORSENTRANSFER {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  selectBank: string;
  duration: string;
  proposedAmt: string;
  SanctionedDate: string;
  uploadSynopsis: string;
  channelsigneddoc: string;
  presanctionletter: string;
  obhdate: string;
  receiptno: string;
  Paymentcode: string;
  bankdetails: string;
  endorsementletter: string;
  forwardingletter: string;
  UploadEndorsementLetter: string;
}


// for static dropdown

@Component({
  selector: 'app-open-budget-head',
  templateUrl: './open-budget-head.component.html',
  styleUrls: ['./open-budget-head.component.scss']
})
export class OpenBudgetHeadComponent implements OnInit {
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

  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  newbtnShow: boolean = false;
  //variable to get Id to update
  updateID: number = 0;

  // for ng select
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
  selectedDuration: number;
  showFields: boolean = false;
  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },

  ];

  maxDate: Date;
  minDate: Date;
  bsValue
  disabledate
  // variable for date
  datemax: string;
  isShowntable: boolean = true; // show by default
  isShownform: boolean = false; // hidden by default
  // datatable variables
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  showImage: boolean;
  //dropdown ngModel variables
  ngduration: any = null
  ngbudgetHead: any = null
  ngDepartment: any = null
  ngschemename: any = null
  ngfundAgency: any = null
  ngselectHead: any = null
  ngselectSubHead: any = null
  ngreceiptHead: any = null
  fundAgencyname: any[];
  duration: any[];
  budgetHead: any[];
  receiptHead: any[];
  departmentname: any[];
  schemename: any[];
  selectHead: any[];
  selectSubHead: any[];
  ngselectBank: any = null
  ngbankdetailsBranch: any = null
  selectbankdetailsBranch: any[];
  selectBankoption: any[];
  selectBankbranchoption: any[];
  obj: any;
  id
  griddata = [];
  priority
  priority1

  constructor(
    private http: HttpClient,
    private config: NgSelectConfig,
    private _OpenBudgetHeadService: OpenBudgetHeadService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public _BankDetailsDropdown: BankDetailsDropdownService,
    public _BankBranchDropdown: BankBranchDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public sanitizer: DomSanitizer,
    public router: Router,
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

    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.EMP_SUB_ROLE_CODE
    this.priority1 = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
   
  }
  ngOnInit(): void {
    this.createForm();
    this.dtExportButtonOptions = {
      ajax: 'fake-data/datatable-data.json',
      columns: [
        {
          title: 'Action',
          render: function (data: any, type: any, full: any) {
            return '<span class="fa fa-fw fa-eye field-icon" id="editbtn"  placement="bottom" ngbTooltip="View"></span>';

          }
        },
        {
          title: 'id',
          data: 'id'
        }, {
          title: 'Name',
          data: 'Name'
        }, {
          title: 'Department',
          data: 'Department'
        }, {
          title: 'Scheme',
          data: 'Scheme'
        }, {
          title: 'Project Title',
          data: 'Project_Title'
        }, {
          title: 'Funding Agency',
          data: 'Funding_Agency'
        }, {
          title: 'Duration',
          data: 'Duration'
        }, {
          title: 'Cost',
          data: 'Cost'
        },

      ],
      dom: 'Btp',
      buttons: [
        'copy',
        'print',
        'excel',
        'csv'
      ],

      /* @rowCallback function for viewform and delClickHandler to passes table data to there filds
      @return row 
    */
      rowCallback: (row: Node, data: any[] | Object, index: number) => {
        const self = this;
        $('td', row).off('click');
        $('td', row).on('click', '#editbtn', () => {
          self.viewform(data);
        });

        return row;
      }
    };

    this.runTimer();

    this._BankDetailsDropdown.getbankDetailsList().pipe(first()).subscribe((data) => {
      this.selectBankoption = data;
    });
    this._BankDetailsDropdown.getpaymentDetailsList().pipe(first()).subscribe({
      next: (data) => {
        this.budgetHead = (data && data.length) ? data : this.fallbackBudgetHeads();
        this.ensureStandardBudgetHeads();
        this.applyDefaultBudgetCodes();
      },
      error: () => {
        this.budgetHead = this.fallbackBudgetHeads();
        this.applyDefaultBudgetCodes();
      }
    });
    this._BankDetailsDropdown.getreceiptDetailsList().pipe(first()).subscribe((data) => {
      this.receiptHead = data;
    });
    // this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data) => {
    //   this.budgetHeadName = data;

    //   data.forEach(element => {
    //     if (element.ITEM_TYPE == 'Non Recurring') {
    //       this.budgetHeadName.push(element)
    //     }
    //     if (element.ITEM_TYPE == 'Recurring') {
    //       this.budgetHeadName.push(element)
    //     }

    //   });
    // });


    this._DepartmentDropdown.getdepartmentList().pipe(first()).subscribe((data) => {
      this.departmentname = data;
    });
    this._SchemeDropdown.getschemeList().pipe(first()).subscribe((data) => {
      this.schemename = data;
    });
    this._FundingAgencyDropdown.getfundingAgencyList().pipe(first()).subscribe((data) => {

      this.fundAgencyname = data;

    });

  }

  // getcode(event) {
  //   this._BankBranchDropdown.getBankBranchList(event.value).pipe(first()).subscribe((data) => {
  //     this.selectBankbranchoption = data;
  //   });
  // }

  getcode(event: any) {
    this._BankBranchDropdown.getBankBranchList(event.value).pipe(first()).subscribe((data) => {
      this.selectBankbranchoption = data;
    });
  }

  counter(i: number) {
    return new Array(i);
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
    this.router.navigateByUrl("/sanctionedProjects/fundSanctionProject");
  }
  // Method to handle validation of form
  createForm() {
    this.angForm = this.fb.group({
      name: [""],
      department: [""],
      schemeName: [""],
      projectTitle: [""],
      fundAgency: [""],
      selectBank: [""],
      duration: [""],
      proposedAmt: [""],
      SanctionedDate: [""],
      uploadSynopsis: [""],
      channelsigneddoc: [""],
      presanctionletter: [""],
      sanctionletter: [""],
      obhdate: [""],
      receiptno: [""],
      Paymentcode: [""],
      bankdetails: [""],
      endorsementletter: [""],
      forwardingletter: [""],
      UploadEndorsementLetter: [""],
      bankdetailsBranch: [""],
      budget_head: [""]
    });

    this.angForm.controls['department'].disable()
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()
  }
  // Method to insert data into database through NestJS
  submit(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let date
    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const dataToSend = {
      TRAN_NO: this.id,
      DATE: (formVal.obhdate == '' || formVal.obhdate == 'Invalid date' || formVal.obhdate == undefined) ? date = '' : date = moment(formVal.obhdate).format('DD/MM/YYYY'),
      USER_NAME: result.USERNAME,
      budgetHeadName: this.budgetHeadName,
      DEPT_CODE: this.ngDepartment

    }
    this._OpenBudgetHeadService.postData(dataToSend).subscribe(data1 => {
      flowSuccess('कॅशबुक: बजेट हेड व बँक नोंदवली', `आता हे <b>cash1234</b> कडे गेले आहे. त्यांना ते ${MENU.financeProcess} मेन्यूमध्ये दिसेल. तिथे ते हप्त्याची पावती व रक्कम (Deposit) नोंदवतील.`);
      this.formSubmitted = false;
      this.router.navigateByUrl("/sanctionedProjects/fundSanctionProject");

    });

  }
  submit1(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let date
    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const dataToSend = {

      TRAN_NO: this.id,
      DATE: (formVal.obhdate == '' || formVal.obhdate == 'Invalid date' || formVal.obhdate == undefined) ? date = '' : date = moment(formVal.obhdate).format('DD/MM/YYYY'),
      RECEIPT_CODE_NUMBER: formVal.receiptno,
      PAYMENT_CODE_NUMBER: formVal.Paymentcode,
      BANK_CODE: this.ngselectBank,
      BANK_BRANCH_ID: this.ngbankdetailsBranch,
      USER_NAME: result.USERNAME,
      budgetHeadName: this.budgetHeadName,
      DEPT_CODE: this.ngDepartment

    }
    if (this.ngselectBank == null && this.ngbankdetailsBranch == null) {
      Swal.fire('Warning!', 'Please fill bank and branch detail !', 'warning');
      return;
    }

    // Save both budget/receipt codes (e.g. A2P1) and bank details for Cashbook login
    this._OpenBudgetHeadService.postData(dataToSend).subscribe({
      next: () => {
        this._OpenBudgetHeadService.postData1(dataToSend).subscribe({
          next: () => {
            Swal.fire('Success!', 'Budget Head, Receipt Head & Bank Details Linked Successfully !', 'success');
            this.formSubmitted = false;
            this.router.navigateByUrl("/sanctionedProjects/fundSanctionProject");
          },
          error: () => {
            Swal.fire('Error!', 'Failed to save bank details.', 'error');
          }
        });
      },
      error: () => {
        // Fallback to saving bank details directly if budget heads already linked
        this._OpenBudgetHeadService.postData1(dataToSend).subscribe({
          next: () => {
            flowSuccess('कॅशबुक: बजेट हेड व बँक नोंदवली', `आता हे <b>cash1234</b> कडे गेले आहे. त्यांना ते ${MENU.financeProcess} मेन्यूमध्ये दिसेल. तिथे ते हप्त्याची पावती व रक्कम (Deposit) नोंदवतील.`);
            this.formSubmitted = false;
            this.router.navigateByUrl("/sanctionedProjects/fundSanctionProject");
          },
          error: () => {
            Swal.fire('Error!', 'Failed to save details.', 'error');
          }
        });
      }
    });
  }

  submit2(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let date
    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const dataToSend = {

      TRAN_NO: this.id,
      // DATE: (formVal.obhdate == '' || formVal.obhdate == 'Invalid date' || formVal.obhdate == undefined) ? date = '' : date = moment(formVal.obhdate).format('DD/MM/YYYY'),
      // RECEIPT_CODE_NUMBER: formVal.receiptno,
      // PAYMENT_CODE_NUMBER: formVal.Paymentcode,
      BANK_CODE: this.ngselectBank,
      BANK_BRANCH_ID: this.ngbankdetailsBranch,
      USER_NAME: result.USERNAME,
      budgetHeadName: this.budgetHeadName,
      DEPT_CODE: this.ngDepartment

    }
    this._OpenBudgetHeadService.postData2(dataToSend).subscribe(data1 => {
      flowSuccess('कॅशबुक: बजेट हेड व बँक नोंदवली', `आता हे <b>cash1234</b> कडे गेले आहे. त्यांना ते ${MENU.financeProcess} मेन्यूमध्ये दिसेल. तिथे ते हप्त्याची पावती व रक्कम (Deposit) नोंदवतील.`);
      this.formSubmitted = false;
      this.router.navigateByUrl("/sanctionedProjects/fundSanctionProject");

    });

  }
  branch
  getbranchcode(event) {
    //
    this.branch = event.value
  }
  proposeDoc
  imageObject1
  imageObject2
  selectedImgArrayDetails1
  selectedImgArrayDetails2
  selectedImagePreview1
  selectedImagePreview2
  proposeDoc1
  proposeDoc2
  budgetHeadName = []
  schemeDefaults: any = null
  budgetHeadNametemp = []
  AddDate
  //Method for append data into fields
  editClickHandler(id) {

    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;

    this._OpenBudgetHeadService.getFormData(id).subscribe(data => {
      this.updateID = data.TRAN_NO;
      this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');

      this.griddata = data.proposedBudget
      this.selectedDuration = data.PROJECT_PERIOD
      this.proposeDoc = data.proposalAttachment
      this.proposeDoc1 = data.fundingAgencyAttach
      this.proposeDoc2 = data.fundingAgency

      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,
        'SanctionedDate': data.SANCTION_DATE,

        // proposed budget data
        'GRIDDATA': this.griddata,
      })

      this.budgetHeadName = [];
      this.budgetHeadNametemp = [];

      const budgetRows = (data.SanctionBudgetTran && data.SanctionBudgetTran.length)
        ? data.SanctionBudgetTran
        : (data.proposedBudget || []);

      const existingMappings: any[] = data.budgethead || [];

      budgetRows.forEach(element => {
        const itemType = this.normalizeItemType(element.ITEM_TYPE, element.SanctionBudgetItem?.NAME || element.itemHead?.NAME || element.ITEM_HEAD_NAME);
        const headLabel = element.SanctionBudgetItem?.NAME || element.itemHead?.NAME || element.ITEM_HEAD_NAME || ('Head #' + element.ITEM_HEAD_CODE);
        const saved = existingMappings.find((m: any) =>
          m.ITEM_HEAD_CODE == element.ITEM_HEAD_CODE &&
          (!m.ITEM_TYPE || this.normalizeItemType(m.ITEM_TYPE, headLabel) === itemType)
        );
        this.budgetHeadNametemp.push({
          key: `${element.ITEM_HEAD_CODE}__${itemType}`,
          label: headLabel,
          value: element.ITEM_HEAD_CODE,
          itemType,
          savedBudgetHead: saved?.BUDGET_HEAD || element.BUDGET_HEAD || null
        });
      });

      const uniqRows = [
        ...new Map(this.budgetHeadNametemp.map(x => [x.key, x])).values()
      ];
      uniqRows.forEach(element => {
        this.budgetHeadName.push(element);
      });
      // defaults depend on the admin scheme configuration: load it first, then pre-select
      this.schemeDefaults = null;
      this.http.get<any>(this.url + '/budget-head/schemeBudgetHeadDefaults/' + (data.SCHEME_CODE || 0)).subscribe({
        next: (d) => { this.schemeDefaults = d; this.applyDefaultBudgetCodes(); },
        error: () => this.applyDefaultBudgetCodes()
      });

      this.imageObject1 = []
      this.selectedImgArrayDetails1 = []
      this.imageObject2 = []
      this.selectedImgArrayDetails2 = []

      for (const [key, value] of Object.entries(data.proposalAttachment)) {

        let selectedObj1 = {};
        let id = data.proposalAttachment[key].DOC_CODE;
        selectedObj1[id] = withFileToken(environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH);
        this.selectedImagePreview1 = selectedObj1[id];
        this.imageObject1.push(selectedObj1)
        this.selectedImgArrayDetails1.push(selectedObj1);
      }

      for (const [key, value] of Object.entries(data.fundingAgencyAttach)) {

        let selectedObj2 = {};
        let id = data.fundingAgencyAttach[key].DOC_CODE;
        selectedObj2[id] = withFileToken(environment.base_url + '/' + data.fundingAgencyAttach[key].ATTACH_PATH);
        this.selectedImagePreview2 = selectedObj2[id];
        this.imageObject1.push(selectedObj2)
        this.selectedImgArrayDetails1.push(selectedObj2);
      }
    })
  }

  documentUrl = this.url + '/'
  urlMap1: SafeResourceUrl
  urlMap2: SafeResourceUrl
  urlMap3: SafeResourceUrl
  viewImagePreviewdata(ele, CODE) {


    this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }
  viewImagePreviewdata1(ele, CODE) {

    this.urlMap2 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }
  viewImagePreviewdata2(ele, CODE) {

    this.urlMap3 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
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
    this._OpenBudgetHeadService.updateData(data).subscribe(() => {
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
        this._OpenBudgetHeadService.deleteData(id).subscribe(data1 => {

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
    this.selectedDuration = null;
    this.selectbankdetail = null;
    this.formSubmitted = false;
    this.child.resetForm();
    this.ngduration = null
    this.ngselectBank = null
    this.ngbankdetailsBranch = null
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
  // program to get the file icon preview
  url1: any
  showPdf: boolean = false
  showExcel: boolean = false
  showWord: boolean = false
  showOther: boolean = false
  synopsis: any


  iconList = [
    { type: "xlsx", icon: "fa fa-file-excel-o" },
    { type: "pdf", icon: "fa fa-file-pdf-o" },
    { type: "jpg", icon: "fa fa-file-image-o" },
  ];

  private fallbackBudgetHeads(): any[] {
    return [
      { label: 'A.2.P.51', value: 101006905 },
      { label: 'B.2.P.106', value: 101006906 }
    ];
  }

  private ensureStandardBudgetHeads(): void {
    const heads = Array.isArray(this.budgetHead) ? [...this.budgetHead] : [];
    const hasExactHead = (glAcno: number, exactLabel: string) =>
      heads.some(h => Number(h?.value) === glAcno || this.normCode(h?.label) === exactLabel);
    let changed = !Array.isArray(this.budgetHead);
    if (!hasExactHead(101006905, 'A.2.P.51')) {
      heads.unshift({ label: 'A.2.P.51', value: 101006905 });
      changed = true;
    }
    if (!hasExactHead(101006906, 'B.2.P.106')) {
      heads.unshift({ label: 'B.2.P.106', value: 101006906 });
      changed = true;
    }
    if (changed) {
      this.budgetHead = heads;
    }
  }

  private normCode(s: any): string {
    // Keep dot-separated segments intact so A.2.P.51 and A.2.P.5.1 never collide
    return String(s || '')
      .trim()
      .toUpperCase()
      .replace(/[\s-]+/g, '')
      .replace(/\.+/g, '.');
  }

  private findBudgetHeadOption(codeOrGl: any): any {
    if (!this.budgetHead?.length || codeOrGl === undefined || codeOrGl === null) return null;
    const raw = String(codeOrGl).trim();
    if (!raw) return null;

    const byGl = this.budgetHead.find(h => String(h?.value) === raw);
    if (byGl) return byGl;

    const norm = this.normCode(raw);
    const byExactLabel = this.budgetHead.find(h => this.normCode(h?.label) === norm);
    if (byExactLabel) return byExactLabel;

    const compact = norm.replace(/\./g, '');
    if (norm === 'A2P.51' || compact === 'A2P51') {
      return this.budgetHead.find(h => Number(h?.value) === 101006905 || this.normCode(h?.label) === 'A.2.P.51') || null;
    }
    if (norm === 'B2P.106' || compact === 'B2P106') {
      return this.budgetHead.find(h => Number(h?.value) === 101006906 || this.normCode(h?.label) === 'B.2.P.106') || null;
    }
    return null;
  }

  normalizeItemType(rawType: any, headName?: string): 'Recurring' | 'Non Recurring' {
    const t = String(rawType || '').trim();
    if (/non[\s-]*rec/i.test(t)) return 'Non Recurring';
    if (/rec/i.test(t)) return 'Recurring';
    if (headName && /equip|hardware|instrument|furniture/i.test(headName)) return 'Non Recurring';
    return 'Recurring';
  }

  /**
   * Pre-selects A.2.P.51 (101006905) for Recurring items and B.2.P.106 (101006906) for Non-Recurring items
   * once both the proposal rows and payment budget code list are available.
   */
  applyDefaultBudgetCodes(): void {
    if (!this.budgetHeadName?.length || !this.budgetHead?.length) return;
    this.ensureStandardBudgetHeads();

    const a2p51Opt = this.findBudgetHeadOption(101006905) || this.findBudgetHeadOption('A.2.P.51');
    const b2p106Opt = this.findBudgetHeadOption(101006906) || this.findBudgetHeadOption('B.2.P.106');

    this.budgetHeadName.forEach((row: any, idx: number) => {
      if (row.selectedValue) return;

      // Use saved real code if previously mapped by cashbook (e.g. A.2.P.51 / B.2.P.106 / A.2.P.1), ignoring placeholders like '1' or '-'
      let chosenOpt: any = null;
      const savedNorm = this.normCode(row.savedBudgetHead);
      const savedCompact = savedNorm.replace(/\./g, '');
      if (savedCompact && /^[A-Z]\d+[A-Z]/i.test(savedCompact)) {
        chosenOpt = this.findBudgetHeadOption(savedNorm);
      }

      // admin configuration for this scheme (Recurring / Non Recurring)
      if (!chosenOpt) {
        const cfg = this.schemeDefaults?.[row.itemType];
        if (cfg?.BUDGET_HEAD) {
          chosenOpt = this.findBudgetHeadOption(cfg.GL_ACNO) || this.findBudgetHeadOption(cfg.BUDGET_HEAD);
        }
      }

      if (!chosenOpt) {
        chosenOpt = row.itemType === 'Non Recurring' ? b2p106Opt : a2p51Opt;
      }

      if (chosenOpt) {
        row.selectedValue = chosenOpt.value;
        this.setAmountData(chosenOpt, idx);
      }
    });
  }

  setAmountData(data, index) {
    const row = this.budgetHeadName?.[index];
    if (!row || data === undefined || data === null) return;
    const selected = typeof data === 'object' ? data : this.findBudgetHeadOption(data);
    if (!selected) return;
    row['selectedValue'] = selected.value;
    row['Amount'] = selected.label;
    // Set receipt automatically to match so backend schema receives both without requiring separate receipt selection
    row['receipt'] = selected.label;
  }
  setAmountData1(data, index) {
    if (!data) return;
    this.budgetHeadName[index]['receipt'] = data.label;
  }
}


