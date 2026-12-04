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
import { ItemService } from './item.service'
import { ActivatedRoute, Router } from '@angular/router';
import { NgSelectConfig } from '@ng-select/ng-select';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { ModeOfPurchaseDropdownService } from "../../../shared/Dropdown/ModeOfPurchase.dropdwon.service";
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import moment from 'moment';
import { checkProjectYearLock, resolveBudgetSummary } from 'src/app/shared/project-lock.util';
import { channelApprovedText, channelRejectedText, flowSuccess, MENU } from 'src/app/shared/flow-message';

// For fetching values from backend

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss']
})
export class ItemComponent implements OnInit {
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

  showapprovebtn: boolean = true;
  showrejectbtn: boolean = true;
  //variable to get Id to update
  updateID: number = 0;
  selectedType: any;
  selectedHead: any;
  selectedSubHead: number;
  selectequimentQty: number;
  selectedCar: number;
  selectfundingagency: number;
  selectschemename: number;
  selectdepartname: number;
  selectbankdetail: number;
  selectprojincharge: number;
  showFields: boolean = false;

  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },

  ];


  //grid, joint ac and attorney variables
  gridID: number;
  gridIndex: number;
  multigrid = [];
  multitravel = [];

  showbtn: boolean = true;
  updateshowbtn: boolean = false;
  gridTrue: boolean;
  editbutton: boolean;
  resettravel: any;
  // for date control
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
  ngduration
  ngmodepurchase
  duration: any[];
  selectSubHead = [];
  selectHead = [];
  allItemHeads: any[] = [];
  proposalData: any;
  tempselectHead: any[];
  selectmodepurchase: any[];
  obj: any;
  showfield: boolean = false
  //dropdown ngModel variables
  ngDepartment: any = null
  ngselectHead: any = null
  ngselectSubHead: any = null
  ngschemename: any = null
  ngfundAgency: any = null
  ngITEM_HEAD_CODE: any = null
  ngITEM_SUB_HEAD_CODE: any = null
  fundAgencyname: any[];
  departmentname: any[];
  schemename: any[];
  subHead: any[]
  documentMaster1 = []
  documentMaster = [{ label: "Attach Document", value: 1 }]
  priority
  id
  ngDate = new Date()
  constructor(
    private http: HttpClient,
    private config: NgSelectConfig,
    private _ItemPurchasePermissionService: ItemService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public _ModeOfPurchaseDropdown: ModeOfPurchaseDropdownService,
    public sanitizer: DomSanitizer,
    public _documentDropdown: DocumentDropdownService,
    private _newProposal: NewProposalService,
    // for dropdown
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public router: Router,
  ) {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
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
    this.createForm();
    this.angForm.controls['department'].disable()
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()

    this.runTimer();

    this._newProposal.getData().pipe(first()).subscribe((data) => {
      this.allItemHeads = Array.isArray(data) ? data : [];
    });

    if (this.id) {
      this._newProposal.getFormData(this.id).subscribe(data1 => {
        this.proposalData = data1;
        if (!this.griddata1 || this.griddata1.length === 0) {
          this.griddata1 = (data1.SanctionBudgetTran || []);
        }
        if (checkProjectYearLock(data1)) {
          this.router.navigateByUrl('/proposalpermissions/requestForItemPurchasePermission');
          return;
        }
        const headsMap = new Map();
        (data1.SanctionBudgetTran || []).forEach((sb: any) => {
          const code = Number(sb.ITEM_HEAD_CODE);
          if (code && !headsMap.has(code)) {
            const name = sb.SanctionBudgetItem?.NAME || sb.ITEM_HEAD_NAME || `Head ${code}`;
            headsMap.set(code, { CODE: code, NAME: name });
          }
        });
        this.tempselectHead = Array.from(headsMap.values());
        this.selectHead = this.tempselectHead;
      });
    }
    this._newProposal.getMODEData().pipe(first()).subscribe((data) => {
      this.selectmodepurchase = data;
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
    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {
      data.forEach(element => {

        if (element.name == 4) {
          this.documentMaster1.push(element);
        }

      })
      this.documentMaster = this.documentMaster1;
    });
  }

  hideshowbutton: boolean = false
  hideshowbutton1: boolean = false
  tempsancdata
  getcode1(event) {
    this.selectHead = [];
    this.selectSubHead = [];
    this.ngselectHead = null;
    this.ngselectSubHead = null;

    let itemType = '';
    if (typeof event === 'string') {
      itemType = event;
    } else if (event?.name) {
      itemType = event.name;
    } else if (event?.value) {
      itemType = event.value;
    } else if (typeof this.selectedType === 'string') {
      itemType = this.selectedType;
    } else if (this.selectedType?.name) {
      itemType = this.selectedType.name;
    } else {
      itemType = String(this.angForm.get('ITEM_TYPE')?.value || '');
    }

    const rawSanction = this.proposalData?.SanctionBudgetTran || this.griddata1 || [];
    const sanctionedForType = rawSanction.filter(
      (sb: any) => String(sb.ITEM_TYPE || '').trim().toLowerCase() === String(itemType || '').trim().toLowerCase()
    );
    this.tempsancdata = sanctionedForType;

    const candidateHeads = (this.allItemHeads && this.allItemHeads.length > 0) ? this.allItemHeads : (this.tempselectHead || []);
    const map = new Map();

    sanctionedForType.forEach((sb: any) => {
      const code = Number(sb.ITEM_HEAD_CODE);
      if (code && !map.has(code)) {
        const found = candidateHeads.find((h: any) => Number(h.CODE) === code);
        const name = found?.NAME || sb.SanctionBudgetItem?.NAME || sb.ITEM_HEAD_NAME || `Head ${code}`;
        map.set(code, { CODE: code, NAME: name });
      }
    });

    if (map.size === 0 && candidateHeads.length > 0) {
      candidateHeads.forEach((h: any) => {
        map.set(Number(h.CODE), h);
      });
    }

    this.selectHead = Array.from(map.values());

    if (this.id && itemType) {
      let obj = {
        TRAN_NO: this.id,
        ITEM_TYPE: itemType
      };
      this._ItemPurchasePermissionService.getsanitemHead(obj).subscribe(data => {
        if (data && data.length > 0) {
          this.tempsancdata = data;
          data.forEach((d: any) => {
            const code = Number(d.ITEM_HEAD_CODE);
            if (code && !this.selectHead.some(sh => Number(sh.CODE) === code)) {
              const found = candidateHeads.find((h: any) => Number(h.CODE) === code);
              const name = found?.NAME || d.SanctionBudgetItem?.NAME || d.ITEM_HEAD_NAME || `Head ${code}`;
              this.selectHead.push({ CODE: code, NAME: name });
            }
          });
        }
      });
    }

    if (itemType === 'Recurring') {
      this.hideshowbutton = true;
      this.hideshowbutton1 = true;
    } else {
      this.hideshowbutton = false;
      this.hideshowbutton1 = true;
    }

    this.angForm.patchValue({
      'BudgetHead': '',
      'SanctionedAmount': '',
      'ReceivedAmount': '',
      'ExpenditureDone': '',
      'UsableBalance': ''
    });
  }
  griddata1 = []
  getcode(event) {
    this.selectSubHead = [];
    this.ngselectSubHead = null;
    this.tempres = 0;
    this.tempusebal = 0;
    this.angForm.controls['ExpenditureDone'].reset();
    this.angForm.controls['UsableBalance'].reset();

    const headCode = event?.CODE != null
      ? Number(event.CODE)
      : (typeof event === 'number' || typeof event === 'string' ? Number(event) : Number(this.angForm.get('ITEM_HEAD_CODE')?.value?.CODE || this.angForm.get('ITEM_HEAD_CODE')?.value));

    if (!headCode || isNaN(headCode)) {
      this.showfield = false;
      return;
    }
    this.showfield = true;

    let itemType = '';
    if (typeof this.selectedType === 'string') {
      itemType = this.selectedType;
    } else if (this.selectedType?.name) {
      itemType = this.selectedType.name;
    } else {
      itemType = String(this.angForm.get('ITEM_TYPE')?.value || '');
    }

    const rawSanction = this.proposalData?.SanctionBudgetTran || this.griddata1 || this.tempsancdata || [];
    const subMap = new Map();

    rawSanction
      .filter((sb: any) => Number(sb.ITEM_HEAD_CODE) === headCode && (!itemType || String(sb.ITEM_TYPE || '').trim().toLowerCase() === String(itemType || '').trim().toLowerCase()))
      .forEach((sb: any) => {
        const code = Number(sb.ITEM_SUB_HEAD_CODE);
        if (code && !subMap.has(code)) {
          const name = sb.SanctionBudgetItemSubHead?.NAME || sb.ITEM_SUB_HEAD_NAME || `Sub Head ${code}`;
          subMap.set(code, { CODE: code, NAME: name, HEAD_ID: headCode });
        }
      });

    this.selectSubHead = Array.from(subMap.values());

    this._newProposal.getDatasubitem(headCode).pipe(first()).subscribe((allSub: any[]) => {
      const list = Array.isArray(allSub) ? allSub : [];
      if (this.selectSubHead.length === 0) {
        this.selectSubHead = list;
      } else {
        list.forEach((sub: any) => {
          const code = Number(sub.CODE);
          if (code && !subMap.has(code)) {
            subMap.set(code, sub);
          }
        });
        this.selectSubHead = Array.from(subMap.values());
      }
    });

    this._newProposal.getFormData(this.id).subscribe(data => {
      this.proposalData = data;
      const headSummary = resolveBudgetSummary(data, headCode);
      if (headSummary.budgetHead) {
        this.angForm.patchValue({
          'BudgetHead': headSummary.budgetHead,
        });
      }
    });
  }

  getcode2(event) {
    this.angForm.patchValue({
      'SanctionedAmount': '',
      'ReceivedAmount': '',
      'ExpenditureDone': '',
      'UsableBalance': ''
    });
    this.tempres = 0;
    this.tempusebal = 0;

    const subHeadCode = event?.CODE != null
      ? Number(event.CODE)
      : (typeof event === 'number' || typeof event === 'string' ? Number(event) : Number(this.angForm.get('ITEM_SUB_HEAD_CODE')?.value?.CODE || this.angForm.get('ITEM_SUB_HEAD_CODE')?.value));

    if (!subHeadCode || isNaN(subHeadCode)) {
      return;
    }

    const headCode = this.ngselectHead?.CODE != null
      ? Number(this.ngselectHead.CODE)
      : Number(this.angForm.get('ITEM_HEAD_CODE')?.value?.CODE || this.angForm.get('ITEM_HEAD_CODE')?.value);

    this._newProposal.getFormData(this.id).subscribe(data => {
      this.proposalData = data;
      const itemSummary = resolveBudgetSummary(data, headCode, subHeadCode);
      const sanction = itemSummary.sanctionedAmount;
      const received = itemSummary.receivedAmount;

      this.angForm.patchValue({
        'SanctionedAmount': sanction.toFixed(2),
        'ReceivedAmount': received.toFixed(2)
      });

      this._ItemPurchasePermissionService.getFormData1(data.TRAN_NO).subscribe(request => {
        const subHeadRequests = (Array.isArray(request) ? request : []).filter(
          req => Number(req?.ITEM_SUB_HEAD_CODE) === Number(subHeadCode) && Number(req?.STATUS_CODE) !== 2
        );

        if (subHeadRequests.length !== 0) {
          this._ItemPurchasePermissionService.getFormData2(data.TRAN_NO).subscribe(result => {
            const actualRows = Array.isArray(result) ? result : [];
            let result1 = 0;

            subHeadRequests.forEach(element => {
              const actualMatch = actualRows.find(
                row => Number(row?.ITEM_PURCHASE_ID) === Number(element?.CODE) ||
                  Number(row?.ITEM_SUB_HEAD_CODE) === Number(element?.ITEM_SUB_HEAD_CODE)
              );
              result1 += actualMatch ? (Number(actualMatch.ITEM_COST) || 0) : (Number(element?.ITEM_COST) || 0);
            });

            this.tempres = result1;
            this.tempusebal = Math.max(0, received - this.tempres);
            this.angForm.patchValue({
              'ExpenditureDone': this.tempres.toFixed(2),
              'UsableBalance': this.tempusebal.toFixed(2)
            });
          });
        } else {
          this.tempres = 0;
          this.tempusebal = Math.max(0, received);
          this.angForm.patchValue({
            'ExpenditureDone': '0.00',
            'UsableBalance': this.tempusebal.toFixed(2)
          });
        }
      });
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

  Back() {

    this.router.navigateByUrl("/proposalpermissions/pendingItemPermission");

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
      ITEM_TYPE: [""],
      ITEM_HEAD_CODE: [""],
      ITEM_SUB_HEAD_CODE: [""],
      ITEM_QTY: [""],
      ITEM_COST: [""],
      ITEM_SELECT_MODE_PURCHASE: [""],
      attachQuotation: [""],
      attachDocument: [""],
      Comment: [""],
      COMMENTPI: [""],
      attachletter: [""],
      attachletter1: [""],
      DATE: [""],
    });
  }
  // Method to insert data into database through NestJS
  newarraydata = []
  submit(event) {

    // event.preventDefault();
    this.formSubmitted = true;
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    const dataToSend = {
      TRAN_NO: this.id,
      TravelData: this.multigrid,
      USER_NAME: result.USERNAME,
      EMP_CODE: result.EMP_CODE,
      AGENCY_CODE: this.proposalData?.AGENCY_CODE || this.ngfundAgency,
      DEPT_CODE: this.proposalData?.DEPT_CODE,
      PROJECT_NAME: this.proposalData?.PROJECT_NAME,
      SHORT_NAME: this.proposalData?.SHORT_NAME
    }
    if (this.multigrid.length != 0) {
      this._ItemPurchasePermissionService.postData1(dataToSend).subscribe(data1 => {
        this.router.navigate(['/proposalpermissions/pendingItemPermission']);
        flowSuccess('PI ने Item Purchase विनंती सबमिट केली', `आता हे <b>HOD</b> कडे गेले आहे. त्यांना ते ${MENU.itemPending} मेन्यूमध्ये दिसेल. तुमची विनंती कुठे आहे ते ${MENU.proposalProgress} मध्ये पाहता येईल. HOD ने नाकारले तर ते तुम्हाला ${MENU.itemRejected} मध्ये दिसेल.`);
        this.formSubmitted = false;
      });
    } else {
      Swal.fire('Warning!', 'Please Fill Data !', 'warning');
    }

  }
  submit1(event) {

  if (Number(this.tempusebal || 0) <= 0) {
  Swal.fire({
    icon: 'warning',
    title: 'Balance Alert',
    text: 'Your balance is 0.',
    confirmButtonText: 'OK'
  });

  }else{
    this.formSubmitted = true;
    const formVal = this.angForm.value;
    const data: any = localStorage.getItem('user');
    const result = JSON.parse(data);

    const dataToSend = {
      TRAN_NO: this.id,
      TravelData: this.multigrid,
      USER_NAME: result.USERNAME,
      EMP_CODE: result.EMP_CODE,
      AGENCY_CODE: this.proposalData?.AGENCY_CODE || this.ngfundAgency,
      DEPT_CODE: this.proposalData?.DEPT_CODE,
      PROJECT_NAME: this.proposalData?.PROJECT_NAME,
      SHORT_NAME: this.proposalData?.SHORT_NAME
    };

    if (this.multigrid.length !== 0) {
      this._ItemPurchasePermissionService.postData(dataToSend).subscribe({
        next: (data1) => {
          flowSuccess('PI ने Item Purchase विनंती सबमिट केली', `आता हे <b>HOD</b> कडे गेले आहे. त्यांना ते ${MENU.itemPending} मेन्यूमध्ये दिसेल. तुमची विनंती कुठे आहे ते ${MENU.proposalProgress} मध्ये पाहता येईल. HOD ने नाकारले तर ते तुम्हाला ${MENU.itemRejected} मध्ये दिसेल.`);
          this.formSubmitted = false;
          this.router.navigate(['/proposalpermissions/pendingItemPermission']);
        },
        error: (error) => {
          if (error?.error?.statusCode === 500) {
            Swal.fire({
              text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
              icon: 'warning',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });

            this.router.navigate(['/proposalpermissions/pendingItemPermission']);
          } else if (error?.error?.statusCode === 404) {
            Swal.fire({
              text: 'Failed to load resource (Error 404)',
              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
          } else {
            console.error('Error during submission:', error);
            Swal.fire({
              text: 'Something went wrong! Please try again later.',
              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
          }
          this.formSubmitted = false; // re-enable form on error
        }
      });
    } else {
      Swal.fire('Warning!', 'Please Fill Data!', 'warning');
    }
  }
  }


  temexp
  tempusebal
  tempres = 0
  AddDate
  travelId
  backButton: boolean = false
  backButton1: boolean = false
  showChannel: boolean = false
  ChannelNAME
  channel = [];
  imageObject1 = new Array();
  selectedImgArrayDetails1 = [];
  selectedImagePreview1: string = "";
  channelMessage: boolean = false
  showChannel1: boolean = false
  showButtonall: boolean = false
  UpdateButton: boolean = false
  techapprobutton: boolean = true

  //Method for append data into fields
  editClickHandler(TRAN_NO) {

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._ItemPurchasePermissionService.getItemdata(TRAN_NO).subscribe(data => {

      if (data.length != 0) {
        this._newProposal.getFormData(TRAN_NO).subscribe(data => {
          this.proposalData = data;
          if (checkProjectYearLock(data)) {
            this.router.navigateByUrl('/proposalpermissions/requestForItemPurchasePermission');
            return;
          }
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
          if (result.employee[0].empRole.CODE == 2) {
            this.showButtonall = true
            this.showButton = false
            this.UpdateButton = false
            this.backButton = false
          } else {
            this.showButtonall = false
            this.showButton = true
            this.UpdateButton = true
            this.backButton = true
          }

          data.itemTran.forEach(ele => {
            if (ele.CHANNEL_APPROVAL_ALLOCATION == 1) {
              this.UpdateButton = false;
              if (result.employee[0].empRole.APPROV_ACCESS == 1) {

                this._ItemPurchasePermissionService.getChannelApproveData(TRAN_NO).subscribe(res => {

                  if (res?.length != 0) {
                    res.forEach(ele => {
                      if (this.id == ele.TRAN_NO) {

                        this.channel.push(ele)

                        if (ele.STATUS_CODE == 1 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority + 1)) {

                          this.ChannelNAME = result.employee[0].empRole.NAME
                          this.showChannel = true
                          this.showChannel1 = false
                          this.channelMessage = false
                          this.showButton = false
                          this.backButton = false
                          this.backButton1 = true
                        } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority <= 5) {
                          this.showChannel = false
                          this.channelMessage = false
                          this.showChannel1 = false
                          this.showButton = false
                          this.backButton = false
                          this.backButton1 = true
                        } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority) {
                          this.showChannel = false
                          this.channelMessage = false
                          this.showChannel1 = false
                          this.showButton = false
                          this.backButton = false
                          this.backButton1 = true
                        }
                        else {
                          this.showChannel = false
                          this.channelMessage = true
                          this.showChannel1 = false
                          this.showButton = false
                          this.backButton = false
                          this.backButton1 = true
                        }
                      }
                    })
                  } else {
                    if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {

                      this.ChannelNAME = result.employee[0].empRole.NAME
                      this.showChannel = true
                      this.channelMessage = false
                      this.showChannel1 = true
                      this.showButton = false
                      this.backButton = false
                      this.backButton1 = true

                    } else {
                      this.showChannel = false
                      this.channelMessage = false
                      this.showChannel1 = false
                      this.showButton = false
                      this.backButton = false
                      this.backButton1 = true
                    }

                  }

                })

              } else {
                this.showButtonall = true
                this.showChannel = false
                this.channelMessage = false
                // this.showtable = false
                // this.showtable1 = false
              }

            } else {
              if (result.employee[0].empRole.CODE == 2) {
                this.showButtonall = true
                this.showButton = false
                this.UpdateButton = false
                this.backButton = false
              } else {
                this.showButtonall = false
                this.showButton = false
                this.UpdateButton = true
                this.backButton = false
              }
              // this.UpdateButton = true;
            }
          })


          this.updateID = data.TRAN_NO;
          this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');

          // this.griddata = data.proposedBudget
          // this.ngfundAgency = data.funAjency.CODE
          // this.multigrid = data.itemTran;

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
        })
      } else {
        this._newProposal.getFormData(TRAN_NO).subscribe(data => {
          this.proposalData = data;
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
          this.showButtonall = true;

          this.backButton = true;
          if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
            this.UpdateButton = false;

          } else {
            this.UpdateButton = true;
          }

          this.updateID = data.TRAN_NO;
          this.multitravel = data.travelTran;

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
        })
      }

      // this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data1) => {
      //   // this.selectHead = data;
      //   data1.forEach(element => {
      //     if (element.value == 3) {
      //       this.travelId = element.value
      //     }
      //   });
      //   data.SanctionBudgetTran.forEach(element => {

      //     if (element.ITEM_HEAD_CODE == this.travelId) {

      //       let finYear
      //       var sysDate = new Date()
      //       var year = sysDate.getFullYear();
      //       var month = new Date().getMonth();
      //       month > 2 ? finYear = year : finYear = year - 1
      //       let yr = finYear + 1
      //       var financeYear = finYear + '-' + yr

      //       if (element.YEAR == financeYear) {
      //         let amount1 = (Number(this.angForm.controls['budgetHead'].value)).toFixed(2)
      //         this.angForm.patchValue({
      //           'budgetHead': element.BUDGET_HEAD,
      //           'sanctionamt': element.ITEM_COST,
      //           'receivedamt': element.ITEM_SANC_COST
      //         })
      //       }
      //     }
      //   });

      //   this._ItemPurchasePermissionService.getFormData1(TRAN_NO).subscribe(request => {
      //     if (request?.length != 0) {
      //       let result1 = 0
      //       request.forEach(element => {
      //         this._ItemPurchasePermissionService.getFormDat2(TRAN_NO).subscribe(result => {
      //           if (result.length != 0) {
      //             // request.forEach(ele => {
      //             if (result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])) {
      //               let id = result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])
      //               result1 = Number(id.ACTUAL_EXPENDITURE) + result1
      //               this.tempres = result1
      //             } else {
      //               result1 = Number(element.APPROX_EXPENDITURE) + result1
      //               this.tempres = result1
      //             }
      //             // })
      //             let sanction = Number(this.angForm.controls['sanctionamt'].value)
      //             let received = Number(this.angForm.controls['receivedamt'].value)
      //             this.tempusebal = received - this.tempres
      //             this.angForm.patchValue({
      //               'expenditure': this.tempres,
      //               'usablebalance': this.tempusebal
      //             })
      //           } else {
      //             // request.forEach(element => {
      //             result1 = Number(element.APPROX_EXPENDITURE) + result1
      //             this.tempres = result1

      //             // });
      //             let sanction = Number(this.angForm.controls['sanctionamt'].value)
      //             let received = Number(this.angForm.controls['receivedamt'].value)
      //             this.tempusebal = received - this.tempres
      //             this.angForm.patchValue({
      //               'expenditure': this.tempres,
      //               'usablebalance': this.tempusebal
      //             })
      //           }
      //         })


      //       })
      //     } else {
      //       let temp = this.angForm.controls['receivedamt'].value
      //       this.angForm.patchValue({
      //         'expenditure': '0.00',
      //         'usablebalance': temp
      //       })
      //     }

      //   })
      // });
    })
  }


  addNewData() {
    this.showButton = true;
    this.updateShow = false;
    this.newbtnShow = false;
    this.resetForm();
  }


  AddData() {
    const formVal = this.angForm.getRawValue();

    const rawType = this.selectedType || formVal.ITEM_TYPE;
    const itemType = typeof rawType === 'object' ? (rawType?.name || rawType?.value || '') : (rawType || '');

    const rawHead = this.ngselectHead || formVal.ITEM_HEAD_CODE;
    const foundHead = typeof rawHead === 'object' ? rawHead : (this.selectHead || []).find(h => h.NAME == rawHead || h.CODE == rawHead);
    const headCode = foundHead?.CODE != null ? Number(foundHead.CODE) : (rawHead !== '' && rawHead != null && !isNaN(Number(rawHead)) ? Number(rawHead) : null);
    const headName = foundHead?.NAME || rawHead?.NAME || formVal.ITEM_HEAD_NAME || '';

    const rawSub = formVal.ITEM_SUB_HEAD_CODE || this.ngselectSubHead;
    const foundSub = typeof rawSub === 'object' ? rawSub : (this.selectSubHead || []).find(s => s.NAME == rawSub || s.CODE == rawSub);
    const subCode = foundSub?.CODE != null ? Number(foundSub.CODE) : (rawSub !== '' && rawSub != null && !isNaN(Number(rawSub)) ? Number(rawSub) : null);
    const subName = foundSub?.NAME || rawSub?.NAME || formVal.ITEM_SUB_HEAD_NAME || '';

    const rawMode = formVal.ITEM_SELECT_MODE_PURCHASE || this.ngSelectMODE;
    const foundMode = typeof rawMode === 'object' ? rawMode : (this.selectmodepurchase || []).find(m => m.NAME == rawMode || m.CODE == rawMode);
    const modeCode = foundMode?.CODE != null ? Number(foundMode.CODE) : (rawMode !== '' && rawMode != null && !isNaN(Number(rawMode)) ? Number(rawMode) : null);
    const modeName = foundMode?.NAME || rawMode?.NAME || formVal.ITEM_SELECT_MODE_PURCHASE_NAME || '';

    const qtyVal = (formVal.ITEM_QTY !== '' && formVal.ITEM_QTY != null && !isNaN(Number(formVal.ITEM_QTY)))
      ? Number(formVal.ITEM_QTY)
      : null;

    var object = {
      ITEM_TYPE: itemType,
      ITEM_HEAD_CODE: headCode,
      ITEM_HEAD_NAME: headName,
      ITEM_SUB_HEAD_CODE: subCode,
      ITEM_SUB_HEAD_NAME: subName,
      ITEM_QTY: qtyVal,
      ITEM_COST: formVal.ITEM_COST,
      ITEM_SELECT_MODE_PURCHASE: modeCode,
      ITEM_SELECT_MODE_PURCHASE_NAME: modeName,
      Document: this.imageObject,
      COMMENT: formVal.COMMENTPI
    };

    if (!object.ITEM_TYPE) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for type", "info");
      return;
    }
    else if (!object.ITEM_HEAD_CODE) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Head", "info");
      return;
    }
    else if (!object.ITEM_SUB_HEAD_CODE) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Sub Head", "info");
      return;
    }
    else if (!formVal.ITEM_COST) {
      Swal.fire("Please Insert Mandatory Record for Equipment Cost");
      return;
    }
    else if (!object.ITEM_SELECT_MODE_PURCHASE) {
      Swal.fire("Warning!", "Please Select Mode of Purchase", "info");
      return;
    }
    else {
      this.angForm.controls['ITEM_TYPE'].disable();
      this.angForm.controls['ITEM_HEAD_CODE'].disable();
      this.multigrid.push(object);
    }

    this.resetgrid();
  }
  ngSelectMODE
  editgrid(id) {
    this.gridIndex = id;
    this.gridID = this.multigrid[id].id;
    this.gridTrue = true;
    this.showbtn = false;
    this.updateshowbtn = true;
    this.editbutton = true;
    this.ngITEM_HEAD_CODE = this.multigrid[id].ITEM_HEAD_CODE
    this.getcode(this.ngITEM_HEAD_CODE)
    this._SelectSubHeadDropdown.getselectSubHeadList(this.ngITEM_HEAD_CODE).pipe(first()).subscribe((data) => {

      this.subHead = data;
      this.ngITEM_SUB_HEAD_CODE = this.multigrid[id].ITEM_SUB_HEAD_CODE
      this.angForm.patchValue({
        ITEM_SUB_HEAD_CODE: this.multigrid[id].ITEM_SUB_HEAD_NAME
      })
    });
    this.ngSelectMODE = this.multigrid[id].ITEM_SELECT_MODE_PURCHASE,
      this.angForm.patchValue({
        ITEM_TYPE: this.multigrid[id].ITEM_TYPE,
        ITEM_HEAD_CODE: this.multigrid[id].ITEM_HEAD_NAME,
        ITEM_SUB_HEAD_CODE: this.multigrid[id].ITEM_SUB_HEAD_NAME,
        ITEM_SELECT_MODE_PURCHASE_NAME: this.multigrid[id].ITEM_SELECT_MODE_PURCHASE_NAME,
        // ITEM_SELECT_MODE_PURCHASE: this.multigrid[id].ITEM_SELECT_MODE_PURCHASE,
        ITEM_QTY: this.multigrid[id].ITEM_QTY,
        ITEM_COST: this.multigrid[id].ITEM_COST,
        Document: this.multigrid[id].Document,
        COMMENTPI: this.multigrid[id].COMMENT

      });
  }
  updateData() {
    let index = this.gridIndex;
    this.showbtn = false;
    this.updateshowbtn = true;
    const formVal = this.angForm.getRawValue();
    const rawHead = formVal.ITEM_HEAD_CODE || this.ngselectHead;
    const foundHead = typeof rawHead === 'object' ? rawHead : (this.selectHead || []).find(h => h.NAME == rawHead || h.CODE == rawHead);
    const headCode = foundHead?.CODE != null ? Number(foundHead.CODE) : (rawHead !== '' && rawHead != null && !isNaN(Number(rawHead)) ? Number(rawHead) : null);
    const headName = foundHead?.NAME || rawHead?.NAME || '';

    const rawSub = formVal.ITEM_SUB_HEAD_CODE || this.ngselectSubHead;
    const foundSub = typeof rawSub === 'object' ? rawSub : (this.selectSubHead || []).find(s => s.NAME == rawSub || s.CODE == rawSub);
    const subCode = foundSub?.CODE != null ? Number(foundSub.CODE) : (rawSub !== '' && rawSub != null && !isNaN(Number(rawSub)) ? Number(rawSub) : null);
    const subName = foundSub?.NAME || rawSub?.NAME || '';

    const rawMode = formVal.ITEM_SELECT_MODE_PURCHASE || this.ngSelectMODE;
    const foundMode = typeof rawMode === 'object' ? rawMode : (this.selectmodepurchase || []).find(m => m.NAME == rawMode || m.CODE == rawMode);
    const modeCode = foundMode?.CODE != null ? Number(foundMode.CODE) : (rawMode !== '' && rawMode != null && !isNaN(Number(rawMode)) ? Number(rawMode) : null);
    const modeName = foundMode?.NAME || rawMode?.NAME || formVal.ITEM_SELECT_MODE_PURCHASE_NAME || '';

    const qtyVal = (formVal.ITEM_QTY !== '' && formVal.ITEM_QTY != null && !isNaN(Number(formVal.ITEM_QTY)))
      ? Number(formVal.ITEM_QTY)
      : null;

    var object = {
      ITEM_TYPE: this.selectedType || formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: headCode,
      ITEM_SUB_HEAD_CODE: subCode,
      ITEM_HEAD_NAME: headName,
      ITEM_SUB_HEAD_NAME: subName,
      ITEM_SELECT_MODE_PURCHASE: modeCode,
      ITEM_SELECT_MODE_PURCHASE_NAME: modeName,
      ITEM_QTY: qtyVal,
      ITEM_COST: formVal.ITEM_COST,
      Document: this.imageObject,
      COMMENT: formVal.COMMENTPI,
      id: this.gridID
    }
    this.multigrid[index] = object;
    this.resetgrid();
    this.showbtn = true;
    this.updateshowbtn = false;
  }

  delgrid(id) {
    this.multigrid.splice(id, 1)
  }

  resetgrid() {
    // this.angForm.controls['ITEM_TYPE'].reset();
    // this.angForm.controls['ITEM_HEAD_CODE'].reset();
    this.angForm.controls['ITEM_SUB_HEAD_CODE'].reset();
    this.angForm.controls['ITEM_QTY'].reset();
    this.angForm.controls['ITEM_COST'].reset();
    this.angForm.controls['COMMENTPI'].reset();

    this.ngSelectMODE = null

    this.angForm.patchValue({
      'SanctionedAmount': '',
      'ReceivedAmount': '',
      'ExpenditureDone': '',
      'UsableBalance': ''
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

    this.showImage = false

    this.ngmodepurchase = null
    this.ngDepartment = null
    this.ngschemename = null
    this.ngfundAgency = null
    this.ngduration = null
    this.ngITEM_HEAD_CODE = null
    this.ngITEM_SUB_HEAD_CODE = null
    this.ngduration = null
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




  selectedDuration
  getDuration(event) {
    if (this.angForm.controls["department"] != null) {
      this.formSubmitted = false;
    }
    this.selectedDuration = event.$ngOptionLabel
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
  imageObject2 = new Array();
  selectedImgArrayDetails2 = [];
  fileChangeEvent2(event: Event, id, valueid) {
    let result
    let arr = [];
    let me = this;
    let obj = {};
    let selectedObj2 = {};
    let file = (event.target as HTMLInputElement).files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async function (ele: any) {

      result = await reader.result;
      let selecetedImg2 = ele.target.result;
      selectedObj2[valueid] = selecetedImg2
      obj[valueid] = result;
    };
    reader.onerror = function (error) {
      console.log('Error: ', error);
    };

    let isExist: boolean = false
    for (let element of this.imageObject2) {
      if (Number(Object.keys(element)[0]) == valueid) {
        isExist = true
        reader.onload = async function (ele: any) {
          result = await reader.result;
          let selecetedImg2 = ele.target.result;
          selectedObj2[valueid] = selecetedImg2
          obj[valueid] = result;
          element[valueid] = result
        };
        break
      }
    }
    if (!isExist) {
      reader.onload = async function (ele: any) {
        result = await reader.result;
        let selecetedImg2 = ele.target.result;
        selectedObj2[valueid] = selecetedImg2
        obj[valueid] = result;
      };
      this.imageObject2.push(obj);
      this.selectedImgArrayDetails.push(selectedObj2);
    }

  }
  urlMap2: SafeResourceUrl
  isImgPreview2: boolean = false
  selectedImagePreview2: string = "";

  viewImagePreview2(ele, id) {

    for (const [key, value] of Object.entries(this.selectedImgArrayDetails2)) {
      let jsonObj = value;
      Object.keys(jsonObj).forEach(key => {

        if (id == key) {
          this.isImgPreview2 = true
          this.selectedImagePreview2 = jsonObj[key];
          this.urlMap2 = this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedImagePreview2);
          throw 'Break';
        }
        else {
          this.isImgPreview2 = false
          this.selectedImagePreview2 = ''
        }
      });
    }
  }


  approve() {
    let date = new Date()
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;

    const dataToSend = {
      TRAN_NO: this.id,
      Document: this.imageObject2,
      TECHNICALC_USER_COMMENT: formVal.Comment,
      IS_APPROVED_TECHNICALC: 1,
      STATUS_DATE: moment(date).format('dd/mm/yyyy'),
      TECHNICALC_USER_CODE: result.EMP_CODE

    }
    if (dataToSend.TECHNICALC_USER_COMMENT == '' || dataToSend.TECHNICALC_USER_COMMENT == undefined || dataToSend.TECHNICALC_USER_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Comment', 'warning');
    } else {
      this._ItemPurchasePermissionService.approve(dataToSend).subscribe(data1 => {
        flowSuccess('तांत्रिक समितीने मंजूर केले', `ही नोंद ${MENU.itemPending} यादीत पाहता येईल.`);
        this.router.navigate(['/proposalpermissions/pendingItemPermission/']);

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
      Document: this.imageObject2,
      TECHNICALC_USER_COMMENT: formVal.Comment,
      IS_APPROVED_TECHNICALC: 2,
      STATUS_DATE: moment(date).format('dd/mm/yyyy'),
      TECHNICALC_USER_CODE: result.EMP_CODE

    }
    if (dataToSend.TECHNICALC_USER_COMMENT == '' || dataToSend.TECHNICALC_USER_COMMENT == undefined || dataToSend.TECHNICALC_USER_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Comment', 'warning');
    } else {
      this._ItemPurchasePermissionService.reject(dataToSend).subscribe(data1 => {
        flowSuccess('तांत्रिक समितीने नाकारले', `ही नोंद ${MENU.itemPending} यादीत पाहता येईल.`);
        this.router.navigate(['/proposalpermissions/pendingItemPermission/']);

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
  approve1() {

    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      TRAN_NO: this.id,
      EMP_CODE: result.EMP_CODE,
      Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
      EMP_ROLE_NAME: result.employee[0].empRole.NAME,
      role: result.employee[0].empRole.CODE,
      DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
      USER_NAME: result.USERNAME,
    }

    // Swal.fire('Success!', 'Success !', 'success');
    // Swal.fire("info","Work in progress!!","info");
    // if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
    //   Swal.fire('Warning!', 'Please Fill Date', 'warning');
    // } else {
    this._ItemPurchasePermissionService.approve2(dataToSend).subscribe(data1 => {

      flowSuccess('चॅनेल मंजुरी नोंदवली', channelApprovedText('item'));
      this.router.navigate(['/proposalpermissions/pendingItemPermissionApprovalChannel/']);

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
    // }
    // Swal.fire("info", "Work in progress!!", "info");
  }
  // method for reject
  reject1() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      TRAN_NO: this.id,
      EMP_CODE: result.EMP_CODE,
      Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
      EMP_ROLE_NAME: result.employee[0].empRole.NAME,
      role: result.employee[0].empRole.CODE,
      DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
      USER_NAME: result.USERNAME,
    }
    // if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
    //   Swal.fire('Warning!', 'Please Fill Date', 'warning');
    // } else {
    this._ItemPurchasePermissionService.reject2(dataToSend).subscribe(data1 => {
      flowSuccess('चॅनेल मध्ये नाकारले', channelRejectedText('item'));
      this.router.navigate(['/proposalpermissions/pendingItemPermissionApprovalChannel/']);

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
    // }

  }

  submitforchannel($event) {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    const dataToSend = {
      TRAN_NO: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 1
    }

    this._ItemPurchasePermissionService.updateItem(dataToSend).subscribe(data1 => {
      flowSuccess('Table / Clerk ने चॅनेल मंजुरीसाठी पाठवले', `आता हे <b>Superintendent (9)</b> कडे गेले आहे. त्यांना ते ${MENU.itemPending} मेन्यूमध्ये दिसेल.`);
      this.router.navigate(['/proposalpermissions/pendingItemPermission/']);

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




