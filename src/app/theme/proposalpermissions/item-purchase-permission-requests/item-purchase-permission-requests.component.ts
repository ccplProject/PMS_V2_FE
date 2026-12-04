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
import { withFileToken } from 'src/app/shared/file-url';
// // Service File For Handling CRUD Operation
import { ItemPurchasePermissionService } from '../item-purchase-permission/item-purchase-permission.service'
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
import { resolveBudgetSummary } from 'src/app/shared/project-lock.util';
import { channelApprovedText, channelRejectedText, flowSuccess, MENU } from 'src/app/shared/flow-message';

@Component({
  selector: 'app-item-purchase-permission-requests',
  templateUrl: './item-purchase-permission-requests.component.html',
  styleUrls: ['./item-purchase-permission-requests.component.scss']
})
export class ItemPurchasePermissionRequestsComponent implements OnInit {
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
  selectedSubHead: any;
  selectequimentQty: number;
  selectedCar: number;
  selectfundingagency: number;
  selectschemename: number;
  selectdepartname: number;
  selectbankdetail: number;
  selectprojincharge: number;
  showfield: boolean = false
  documentUrl = this.url + '/'
  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },

  ];
  multigrid = []
  //grid, joint ac and attorney variables
  gridID: number;
  gridIndex: number;
  // multigrid: any;
  multigrid1 = [];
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
  asactualItem: any;
  //dropdown ngModel variables
  ngduration
  ngmodepurchase
  duration: any[];
  selectSubHead: any[];
  selectHead: any[];
  selectmodepurchase: any[];
  obj: any;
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
  showHideBudget: boolean = false;
  griddata1: any[] = [];
  allItemHeads: any[] = [];
  tempselectHead: any[] = [];
  tempsancdata: any[] = [];
  proposalData: any;
  tranNo: any;

  viewImagePreviewdatanew() {
    this.showHideBudget = !this.showHideBudget;
  }
  constructor(
    private http: HttpClient,
    private config: NgSelectConfig,
    private _ItemPurchasePermissionService: ItemPurchasePermissionService,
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
    this.editClickHandler(this.id)
    // this.maxDate = new Date();
    // this.maxDate.setDate(this.maxDate.getDate());
  }
  ngOnInit(): void {
    this.createForm();
    this.angForm.controls['department'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['schemeName'].disable()
    // this.angForm.controls['duration'].disable()
    // this.dtExportButtonOptions = {
    //   ajax: 'fake-data/datatable-data.json',
    //   columns: [
    //     {
    //       title: 'Action',
    //       render: function (data: any, type: any, full: any) {
    //         return '<span class="fa fa-fw fa-eye field-icon" id="editbtn"  placement="bottom" ngbTooltip="View"></span>';
    //       }
    //     },
    //     {
    //       title: 'id',
    //       data: 'id'
    //     }, {
    //       title: 'Name',
    //       data: 'Name'
    //     }, {
    //       title: 'Department',
    //       data: 'Department'
    //     }, {
    //       title: 'Scheme',
    //       data: 'Scheme'
    //     }, {
    //       title: 'Project Title',
    //       data: 'Project_Title'
    //     }, {
    //       title: 'Funding Agency',
    //       data: 'Funding_Agency'
    //     }, {
    //       title: 'Duration',
    //       data: 'Duration'
    //     }, {
    //       title: 'Cost',
    //       data: 'Cost'
    //     },

    //   ],
    //   dom: 'Btp',
    //   buttons: [
    //     'copy',
    //     'print',
    //     'excel',
    //     'csv'
    //   ],

    //   /* @rowCallback function for viewform and delClickHandler to passes table data to there filds
    //   @return row 
    // */
    //   rowCallback: (row: Node, data: any[] | Object, index: number) => {
    //     const self = this;
    //     $('td', row).off('click');
    //     $('td', row).on('click', '#editbtn', () => {
    //       self.viewform(data);
    //     });

    //     return row;
    //   }
    // };

    this.runTimer();

    this._newProposal.getData().pipe(first()).subscribe((data) => {
      console.log("data - >>>>", data);
      this.allItemHeads = data || [];
      this.tempselectHead = data || [];
      this.selectHead = data || [];
      this._ItemPurchasePermissionService.getItemdata(this.id).subscribe(res => {
        const tNo = res[0]?.TRAN_NO;
        this.tranNo = tNo;
        if (tNo) {
          this._newProposal.getFormData(tNo).subscribe(data1 => {
            console.log("data1 - >>>>", data1);
            this.proposalData = data1;
            this.griddata1 = data1.SanctionBudgetTran || [];
          });
        }
      });
    });

    // this._newProposal.getData().pipe(first()).subscribe((data) => {
    //   this.selectHead = data;
    // });
    // this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data) => {
    //   
    //   this.selectHead = data;
    // });
    // this._SelectSubHeadDropdown.getselectSubHeadList(code).pipe(first()).subscribe((data) => {
    //   this.selectSubHead = data;
    // });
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
    // this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data) => {
    //   this.selectHead = data;
    // });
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

  temexp
  tempusebal
  tempres

  hideshowbutton: boolean = false
  hideshowbutton1: boolean = false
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

    const tranNo = this.tranNo || this.proposalData?.TRAN_NO || this.id;
    if (tranNo && itemType) {
      let obj = {
        TRAN_NO: tranNo,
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

    const tranNo = this.tranNo || this.proposalData?.TRAN_NO || this.id;
    const fetchProposalId = tranNo || this.id;

    this._newProposal.getFormData(fetchProposalId).subscribe(data => {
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

    const subHeadCode = event?.CODE != null
      ? Number(event.CODE)
      : (typeof event === 'number' || typeof event === 'string' ? Number(event) : Number(this.angForm.get('ITEM_SUB_HEAD_CODE')?.value?.CODE || this.angForm.get('ITEM_SUB_HEAD_CODE')?.value));

    if (!subHeadCode || isNaN(subHeadCode)) {
      return;
    }

    const headCode = this.ngselectHead?.CODE != null
      ? Number(this.ngselectHead.CODE)
      : Number(this.angForm.get('ITEM_HEAD_CODE')?.value?.CODE || this.angForm.get('ITEM_HEAD_CODE')?.value);

    const tranNo = this.tranNo || this.proposalData?.TRAN_NO || this.id;
    this._newProposal.getFormData(tranNo).subscribe(data => {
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
            let actualExpenditure = 0;
            const actualList = Array.isArray(result) ? result : [];

            subHeadRequests.forEach(element => {
              const matchedActual = actualList.find(act =>
                Number(act['ITEM_HEAD_CODE']) === Number(element['ITEM_HEAD_CODE']) &&
                Number(act['ITEM_SUB_HEAD_CODE']) === Number(element['ITEM_SUB_HEAD_CODE'])
              );
              if (matchedActual && matchedActual.ITEM_COST != null) {
                actualExpenditure += Number(matchedActual.ITEM_COST);
              } else {
                actualExpenditure += Number(element.ITEM_COST || 0);
              }
            });

            this.tempres = actualExpenditure;
            this.tempusebal = received - this.tempres;
            this.angForm.patchValue({
              'ExpenditureDone': this.tempres.toFixed(2),
              'UsableBalance': this.tempusebal.toFixed(2)
            });
          });
        } else {
          this.angForm.patchValue({
            'ExpenditureDone': '0.00',
            'UsableBalance': received.toFixed(2)
          });
        }
      });
    });
  } counter(i: number) {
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
    // this.isShowntable = this.isShowntable;
    // this.isShownform =  this.isShownform;
    // this.isShowntable = true; // show by default
    // this.isShownform = false; // hidden by default
    this.router.navigateByUrl("/proposalpermissions/approveItemPurchaseRequests");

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
      attachletter: [""],
      attachletter1: [""],
      DATE: [""],
      FINANCE_USER_COMMENT: [""],
      HOD_COMMENT: [""],
      tcomment: [""],
      hcomment: [""],
    });
  }
  // Method to insert data into database through NestJS
  submit(event) {

    // event.preventDefault();
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const dataToSend = {
      TRAN_NO: this.id,
      TravelData: this.multigrid,
      USER_NAME: result.USERNAME,
      'EMP_CODE': result.EMP_CODE,

    }
    this._ItemPurchasePermissionService.postData(dataToSend).subscribe(data1 => {

      this.router.navigate(['/proposalpermissions/approveItemPurchaseRequests']);
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.formSubmitted = false;

    });

  }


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
  CODE
  tran_no
  hod_Data
  table_Data
  hod_status
  table_status
  actualHodApproved: boolean = false
  //Method for append data into fields
  editClickHandler(TRAN_NO) {

    let data: any = localStorage.getItem('user');
    console.log("localstorage data ->>>", data)
    let result = JSON.parse(data);
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._ItemPurchasePermissionService.getItemdata(Number(TRAN_NO)).subscribe(data => {
      console.log("API data ->>>", data)
      this.tran_no = data && data[0] ? data[0].TRAN_NO : this.tran_no // NEW: empty answer no longer crashes
      if (data.length != 0) {
        // this._newProposal.getFormData(TRAN_NO).subscribe(data => {
        if (result.employee[0].empRole.CODE == 2) {
          this.showButtonall = true
          this.showButton = false
          this.UpdateButton = false
          this.backButton = false
        } else if (result.employee[0].empRole.CODE == 4) {
          this.showButtonall = false
          this.showButton = true
          this.UpdateButton = true
          this.backButton = true
        } else {
          this.showButtonall = false
          this.showButton = true
          this.UpdateButton = false
          this.backButton = true
        }

        data.forEach(ele => {
          console.log("element ->>", ele)
          if (ele.CHANNEL_APPROVAL_ALLOCATION == 1) {
            this.UpdateButton = false;
            if (result.employee[0].empRole.APPROV_ACCESS == 1) {

              this._ItemPurchasePermissionService.getChannelApproveData(data[0].CODE).subscribe(res => {

                if (res?.length != 0) {
                  res.forEach(ele => {
                    if (data[0].CODE == ele.ITEM_PURCHASE_PERMISSION_ID) {

                      this.hod_Data = data[0].HOD_COMMENT
                      this.table_Data = data[0].TABLE_COMMENT
                      this.hod_status = data[0].HOD_APPROVAL
                      this.table_status = data[0].CHANNEL_APPROVAL_ALLOCATION

                      this.channel.push(ele)

                      if (ele.STATUS_CODE == 1 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority + 1)) {

                        this.ChannelNAME = result.employee[0].empRole.NAME
                        // this.ChannelEmpNAME = result.NAME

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
                    // this.ChannelEmpNAME = result.NAME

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


        this.updateID = data[0].TRAN_NO;
        // this.griddata = data.proposedBudget
        // this.ngfundAgency = data.funAjency.CODE
        this.multigrid1 = data;
        // Finance (pgbills) may act on the actual purchase only after the HOD approved it
        // (HOD_APPROVAL = 1 on the actual-purchase rows; draft rows STATUS_CODE 9 are ignored).
        const actualRows = (data[0]?.ItemPermission || []).filter(r => Number(r.STATUS_CODE) !== 9);
        this.actualHodApproved = actualRows.length > 0 && actualRows.every(r => Number(r.HOD_APPROVAL) === 1);
        console.log("multigrid1 ->>", this.multigrid1)
        this.multigrid = [];

        this._ItemPurchasePermissionService.getasactualitemAttach().subscribe(data => {
          this.asactualItem = data;
        });
        this.angForm.patchValue({
          'name': data[0].itemTran.SHORT_NAME,
          'department': data[0].itemTran.DEPT_CODE,
          'schemeName': data[0].itemTran.SCHEME_CODE,
          'projectTitle': data[0].itemTran.PROJECT_NAME,
          'fundAgency': data[0].itemTran.AGENCY_CODE,
          'duration': data[0].itemTran.PROJECT_PERIOD,
          'proposedAmt': data[0].itemTran.TRAN_AMOUNT,
          'ITEM_TYPE': data[0].ITEM_TYPE,

        })
        this.ngselectHead = data[0].ITEM_HEAD_NAME;
        const subHeadName = data[0].ITEM_SUB_HEAD_NAME;
        this._newProposal.getDatasubitem(data[0].ITEM_HEAD_CODE).pipe(first()).subscribe((subData) => {
          this.selectSubHead = subData;
          this.ngselectSubHead = subHeadName;
        });
        this._newProposal.getFormData(data[0].TRAN_NO).subscribe(newdata => {
          this.showfield = true
          newdata.SanctionBudgetTran.forEach(element => {

            if (element.ITEM_HEAD_CODE == data[0].ITEM_HEAD_CODE) {

              let finYear
              var sysDate = new Date()
              var year = sysDate.getFullYear();
              var month = new Date().getMonth();
              month > 2 ? finYear = year : finYear = year - 1
              let yr = finYear + 1
              var financeYear = finYear + '-' + yr

              // if (element.YEAR == financeYear) {
              newdata.budgethead.forEach(element1 => {
                if (element1.ITEM_HEAD_CODE == data[0].ITEM_HEAD_CODE) {
                  this.angForm.patchValue({
                    'BudgetHead': element1.BUDGET_HEAD,
                  })
                }
              })
              // }           

            }
          });
          const res1 = newdata.SanctionBudgetTran.filter((page1) => (page1.ITEM_HEAD_CODE == data[0].ITEM_HEAD_CODE) && (page1.ITEM_SUB_HEAD_CODE == data[0].ITEM_SUB_HEAD_CODE))

          console.log("result1 ->>>", res1)
          let itemcost = res1.reduce((accumulator, object) => {
            return accumulator + Number(object.ITEM_COST);
          }, 0);
          let sanctionitemcost = res1.reduce((accumulator, object) => {
            return accumulator + Number(object.ITEM_SANC_COST);
          }, 0);
          this.angForm.patchValue({
            'SanctionedAmount': itemcost,
            'ReceivedAmount': sanctionitemcost
          })
          this._ItemPurchasePermissionService.getFormData1(data[0].TRAN_NO).subscribe(request => {

            if (request?.length != 0) {
              let result1 = 0
              this._ItemPurchasePermissionService.getFormData2(data[0].TRAN_NO).subscribe(result => {
                if (result.length != 0) {
                  const res1 = request.filter((page1) => (page1.ITEM_HEAD_CODE === data[0].ITEM_HEAD_CODE) && (page1.ITEM_SUB_HEAD_CODE === data[0].ITEM_SUB_HEAD_CODE))
                  this.tempres = res1.reduce((accumulator, object) => {
                    return accumulator + Number(object.ITEM_COST);
                  }, 0);
                  // request.forEach(element => {
                  //   if (result.find(data => data['ITEM_HEAD_CODE'] == element['ITEM_HEAD_CODE'])) {
                  //     let id = result.find(data => data['ITEM_HEAD_CODE'] == element['ITEM_HEAD_CODE'])
                  //     result1 = Number(id.ITEM_COST) + result1
                  //     this.tempres = result1
                  //   } else {
                  //     result1 = Number(element.ITEM_COST) + result1
                  //     this.tempres = result1
                  //   }
                  // });
                  let sanction = Number(this.angForm.controls['SanctionedAmount'].value)
                  let received = Number(this.angForm.controls['ReceivedAmount'].value)
                  this.tempusebal = received - this.tempres
                  this.angForm.patchValue({
                    'ExpenditureDone': this.tempres,
                    'UsableBalance': this.tempusebal
                  })
                } else {

                  // request.forEach(element => {

                  // this._ItemPurchasePermissionService.getFormData1(Number(data[0].TRAN_NO)).subscribe(result => {

                  // if (result.length != 0) {

                  const res1 = request.filter((page1) => (page1.ITEM_HEAD_CODE === data[0].ITEM_HEAD_CODE) && (page1.ITEM_SUB_HEAD_CODE === data[0].ITEM_SUB_HEAD_CODE))
                  this.tempres = res1.reduce((accumulator, object) => {
                    return accumulator + Number(object.ITEM_COST);
                  }, 0);

                  // } else {

                  //   const res1 = request.filter((page1) => (page1.ITEM_HEAD_CODE == data[0].ITEM_HEAD_CODE) && ((page1.ITEM_SUB_HEAD_CODE === data[0].ITEM_SUB_HEAD_CODE)))
                  //   console.log(res1)
                  //   this.tempres = res1.reduce((accumulator, object) => {
                  //     return accumulator + Number(object.ITEM_COST);
                  //   }, 0);

                  // }
                  let sanction = Number(this.angForm.controls['SanctionedAmount'].value)
                  let received = Number(this.angForm.controls['ReceivedAmount'].value)
                  this.tempusebal = received - this.tempres
                  this.angForm.patchValue({
                    'ExpenditureDone': this.tempres,
                    'UsableBalance': this.tempusebal
                  })
                  // })
                  // });

                }

              })

              this.temexp
              this.tempusebal
            } else {
              let temp = this.angForm.controls['ReceivedAmount'].value
              this.angForm.patchValue({
                'ExpenditureDone': '0.00',
                'UsableBalance': temp
              })
            }

          })

        })
        let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
        this.angForm.patchValue({
          'proposedAmt': amount
        })
        this.imageObject = []
        this.selectedImgArrayDetails = []
        // })
      }
    })
  }

  addNewData() {
    this.showButton = true;
    this.updateShow = false;
    this.newbtnShow = false;
    this.resetForm();
  }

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
        this._ItemPurchasePermissionService.deleteData(id).subscribe(data1 => {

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
  AddData() {
    const formVal = this.angForm.getRawValue();
    const rawHead = formVal.ITEM_HEAD_CODE || this.ngselectHead;
    const foundHead = typeof rawHead === 'object' ? rawHead : (this.selectHead || []).find((page1) => page1.NAME == rawHead || page1.CODE == rawHead);
    const headCode = foundHead?.CODE != null ? Number(foundHead.CODE) : (rawHead !== '' && rawHead != null && !isNaN(Number(rawHead)) ? Number(rawHead) : null);
    const headName = foundHead ? foundHead.NAME : (rawHead?.NAME || rawHead || '');

    const rawSub = formVal.ITEM_SUB_HEAD_CODE || this.ngselectSubHead;
    const foundSub = typeof rawSub === 'object' ? rawSub : (this.selectSubHead || []).find((page1) => page1.NAME == rawSub || page1.CODE == rawSub);
    const subCode = foundSub?.CODE != null ? Number(foundSub.CODE) : (rawSub !== '' && rawSub != null && !isNaN(Number(rawSub)) ? Number(rawSub) : null);
    const subName = foundSub ? foundSub.NAME : (rawSub?.NAME || rawSub || '');

    const rawMode = formVal.ITEM_SELECT_MODE_PURCHASE || this.ngSelectMODE;
    const foundMode = typeof rawMode === 'object' ? rawMode : (this.selectmodepurchase || []).find((page1) => page1.NAME == rawMode || page1.CODE == rawMode);
    const modeCode = foundMode?.CODE != null ? Number(foundMode.CODE) : (rawMode !== '' && rawMode != null && !isNaN(Number(rawMode)) ? Number(rawMode) : null);
    const modeName = foundMode ? foundMode.NAME : (rawMode?.NAME || rawMode || '');

    const qtyVal = (formVal.ITEM_QTY !== '' && formVal.ITEM_QTY != null && !isNaN(Number(formVal.ITEM_QTY)))
      ? Number(formVal.ITEM_QTY)
      : null;

    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: headCode,
      ITEM_HEAD_NAME: headName,
      ITEM_SUB_HEAD_CODE: subCode,
      ITEM_SUB_HEAD_NAME: subName,
      ITEM_QTY: qtyVal,
      ITEM_COST: formVal.ITEM_COST,
      ITEM_SELECT_MODE_PURCHASE: modeCode,
      ITEM_SELECT_MODE_PURCHASE_NAME: modeName,
      Document: this.imageObject,
      CODE: this.id
    };

    if (formVal.ITEM_TYPE == "" || formVal.ITEM_TYPE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for type", "info");
      return;
    }
    else if (!headCode) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Head", "info");
      return;
    }
    else if (!subCode) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Sub Head", "info");
      return;
    }
    else if (formVal.ITEM_COST == "" || formVal.ITEM_COST == null) {
      Swal.fire("Please Insert Mandatory Record for Equipment Cost");
      return;
    }
    else if (!modeCode) {
      Swal.fire("Warning!", "Please Select Mode of Purchase", "info");
      return;
    }
    else {
      if (this.gridTrue && this.gridIndex != null && this.multigrid[this.gridIndex]) {
        this.multigrid[this.gridIndex] = { ...this.multigrid[this.gridIndex], ...object };
        this.gridTrue = false;
        this.gridIndex = null;
        this.showbtn = true;
        this.updateshowbtn = false;
        this.editbutton = false;
      } else {
        this.multigrid.push(object);
      }
    }
    this.resetgrid();
  }

  ngSelectMODE
  editgrid(id) {
    this.gridIndex = id;
    this.gridID = this.multigrid[id].CODE;
    this.gridTrue = true;
    this.showbtn = false;
    this.updateshowbtn = true;
    this.editbutton = true;
    this.ngITEM_HEAD_CODE = this.multigrid[id].ITEM_HEAD_CODE;
    this.getcode(this.ngITEM_HEAD_CODE);
    this._SelectSubHeadDropdown.getselectSubHeadList(this.ngITEM_HEAD_CODE).pipe(first()).subscribe((data) => {
      this.subHead = data;
      this.ngITEM_SUB_HEAD_CODE = this.multigrid[id].ITEM_SUB_HEAD_CODE;
      this.angForm.patchValue({
        ITEM_SUB_HEAD_CODE: this.multigrid[id].ITEM_SUB_HEAD_NAME
      });
    });
    this.ngSelectMODE = this.multigrid[id].ITEM_SELECT_MODE_PURCHASE;
    this.angForm.patchValue({
      ITEM_TYPE: this.multigrid[id].ITEM_TYPE,
      ITEM_HEAD_CODE: this.multigrid[id].ITEM_HEAD_NAME,
      ITEM_SUB_HEAD_CODE: this.multigrid[id].ITEM_SUB_HEAD_NAME,
      ITEM_SELECT_MODE_PURCHASE_NAME: this.multigrid[id].ITEM_SELECT_MODE_PURCHASE_NAME,
      ITEM_QTY: this.multigrid[id].ITEM_QTY,
      ITEM_COST: this.multigrid[id].ITEM_COST,
      Document: this.multigrid[id].Document,
    });
  }
  updateData() {
    let index = this.gridIndex;
    this.showbtn = false;
    this.updateshowbtn = true;
    const formVal = this.angForm.value;

    const rawHead = formVal.ITEM_HEAD_CODE || this.ngselectHead;
    const foundHead = typeof rawHead === 'object' ? rawHead : (this.selectHead || []).find((page1) => page1.NAME == rawHead || page1.CODE == rawHead);
    const headCode = foundHead ? foundHead.CODE : rawHead;
    const headName = foundHead ? foundHead.NAME : (rawHead?.NAME || rawHead);

    const rawSub = formVal.ITEM_SUB_HEAD_CODE || this.ngselectSubHead;
    const foundSub = typeof rawSub === 'object' ? rawSub : (this.selectSubHead || []).find((page1) => page1.NAME == rawSub || page1.CODE == rawSub);
    const subCode = foundSub ? foundSub.CODE : rawSub;
    const subName = foundSub ? foundSub.NAME : (rawSub?.NAME || rawSub);

    const rawMode = formVal.ITEM_SELECT_MODE_PURCHASE || this.ngSelectMODE;
    const foundMode = typeof rawMode === 'object' ? rawMode : (this.selectmodepurchase || []).find((page1) => page1.NAME == rawMode || page1.CODE == rawMode);
    const modeCode = foundMode ? foundMode.CODE : rawMode;
    const modeName = foundMode ? foundMode.NAME : (rawMode?.NAME || rawMode);

    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: headCode,
      ITEM_SUB_HEAD_CODE: subCode,
      ITEM_HEAD_NAME: headName,
      ITEM_SUB_HEAD_NAME: subName,
      ITEM_SELECT_MODE_PURCHASE: modeCode,
      ITEM_SELECT_MODE_PURCHASE_NAME: modeName,
      ITEM_QTY: formVal.ITEM_QTY,
      ITEM_COST: formVal.ITEM_COST,
      Document: this.imageObject,
      id: this.gridID,
      CODE: this.CODE
    };
    this.multigrid[index] = object;
    this.resetgrid();
    this.showbtn = true;
    this.updateshowbtn = false;
  }

  delgrid(id) {
    this.multigrid.splice(id, 1)
  }

  resetgrid() {

    this.angForm.controls['ITEM_SUB_HEAD_CODE'].reset();
    this.angForm.controls['ITEM_QTY'].reset();
    this.angForm.controls['ITEM_COST'].reset();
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
    //this.child.resetForm();
  }
  ngAfterViewInit(): void {
    // this.myInputField.nativeElement.focus();
  }

  // program to get the file icon preview


  iconList = [
    { type: "xlsx", icon: "fa fa-file-excel-o" },
    { type: "pdf", icon: "fa fa-file-pdf-o" },
    { type: "jpg", icon: "fa fa-file-image-o" },
  ];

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
  //  debugger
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
      console.log("data to send ->>>", dataToSend)
      this._ItemPurchasePermissionService.approve(dataToSend).subscribe(data1 => {
        flowSuccess('तांत्रिक समितीने मंजूर केले', `ही नोंद ${MENU.itemPending} यादीत पाहता येईल.`);
        this.router.navigate(['/proposalpermissions/approveItemPurchaseRequests/']);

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
        this.router.navigate(['/proposalpermissions/approveItemPurchaseRequests/']);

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
      this.router.navigate(['/proposalpermissions/approveItemPurchaseRequests/']);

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

  asActualsubmit($event) {
    debugger
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const dataToSend = {
      CODE: this.id,
      TRAN_NO: this.updateID,
      TravelData: this.multigrid,
      USER_NAME: result.USERNAME,
      'EMP_CODE': result.EMP_CODE,

    }
   this._ItemPurchasePermissionService.asActualpostData(dataToSend).subscribe(async data1 => {

  await Swal.fire({
    icon: 'success',
    title: 'Success!',
    html: `<b>PI ने प्रत्यक्ष खर्चाची बिले अपलोड केली</b><div style="margin-top:10px">आता हे <b>HOD</b> कडे गेले आहे. त्यांना ते ${MENU.itemBills} मेन्यूमध्ये दिसेल. HOD नंतर ते <b>Finance (pgbills)</b> कडे पाठवतील.</div>`,
    confirmButtonText: 'OK'
  });

  this.formSubmitted = false;
  this.router.navigate(['/proposalpermissions/approveItemPurchaseRequests']);

});
  }

  asActualBack() {
    this.router.navigateByUrl("/proposalpermissions/approveItemPurchaseRequests");
  }



  getAttachPath(tranNo: any) {
    debugger
    const attachment = this.asactualItem.find(
      x => x.tran_no === tranNo
    );

    return attachment ? attachment.attach_path : '';
  }

  viewRowAttachment(data: any) {
    let url = '';
    if (data?.Document && Array.isArray(data.Document) && data.Document.length > 0 && data.Document[0]) {
      const firstDoc = data.Document[0];
      const firstKey = Object.keys(firstDoc)[0];
      if (firstKey && firstDoc[firstKey]) {
        url = firstDoc[firstKey];
      }
    }
    if (!url && data?.itemAttachTran && data.itemAttachTran.length > 0 && data.itemAttachTran[0]?.ATTACH_PATH) {
      url = this.documentUrl + data.itemAttachTran[0].ATTACH_PATH;
    }
    if (!url) {
      const attachPath = this.getAttachPath(data?.TRAN_NO || this.updateID);
      if (attachPath) {
        url = this.documentUrl + attachPath;
      }
    }
    this.viewImagePreviewdata(null, url);
  }

  viewImagePreviewdata(ele, CODE) {
    if (!CODE || CODE === this.documentUrl) {
      this.urlMap = null;
      Swal.fire('Info', 'No attachment found for this item.', 'info');
      return;
    }
    const finalUrl = (typeof CODE === 'string' && CODE.startsWith('http')) ? withFileToken(CODE) : CODE;
    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(finalUrl);
  }


  asactualapprove() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      FINANCE_USER_COMMENT: formVal.FINANCE_USER_COMMENT,
      USER_NAME: result.USERNAME,
      USER_CODE: result.EMP_CODE,
      IS_APPROVED_FINANCE: 2
    }

    // Swal.fire('Success!', 'Success !', 'success');
    // Swal.fire("info","Work in progress!!","info");
    if (dataToSend.FINANCE_USER_COMMENT == '' || dataToSend.FINANCE_USER_COMMENT == undefined || dataToSend.FINANCE_USER_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._ItemPurchasePermissionService.approveFinance(dataToSend).subscribe(data1 => {
        flowSuccess('Finance ने actual बिले मंजूर केली', `या खरेदीची प्रक्रिया पूर्ण झाली.`);
        this.router.navigateByUrl("/proposalpermissions/approveItemPurchaseRequests");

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
  asactualapproveHOD() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      HOD_COMMENT: formVal.HOD_COMMENT,
      USER_NAME: result.USERNAME,
      USER_CODE: result.EMP_CODE,
      HOD_APPROVAL: 1
      // IS_APPROVED_FINANCE: 2
    }

    // Swal.fire('Success!', 'Success !', 'success');
    // Swal.fire("info","Work in progress!!","info");
    if (dataToSend.HOD_COMMENT == '' || dataToSend.HOD_COMMENT == undefined || dataToSend.HOD_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._ItemPurchasePermissionService.approveASHOD(dataToSend).subscribe(data1 => {
        flowSuccess('HOD ने actual बिले मंजूर केली', `आता हे <b>Finance (pgbills)</b> कडे गेले आहे. त्यांना ते ${MENU.itemBills} मेन्यूमध्ये दिसेल.`);
        this.router.navigateByUrl("/proposalpermissions/approveItemPurchaseRequests");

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
  asactualreject() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      FINANCE_USER_COMMENT: formVal.FINANCE_USER_COMMENT,
      USER_NAME: result.USERNAME,
      USER_CODE: result.EMP_CODE,
      IS_APPROVED_FINANCE: 2

    }
    if (dataToSend.FINANCE_USER_COMMENT == '' || dataToSend.FINANCE_USER_COMMENT == undefined || dataToSend.FINANCE_USER_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._ItemPurchasePermissionService.rejectFinance(dataToSend).subscribe(data1 => {
        flowSuccess('Finance ने actual बिले नाकारली', `ही नोंद PI कडे परत आहे. PI ने ${MENU.itemBills} मेन्यूमध्ये ती पाहून दुरुस्त करावी.`);
        this.router.navigateByUrl("/proposalpermissions/approveItemPurchaseRequests");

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


  downloadFile() {
    const link = document.createElement('a');

    link.href = this.selectedImagePreview;

    if (this.selectedImagePreview.includes('application/pdf')) {
      link.download = 'Document.pdf';
    } else {
      link.download = 'Image.jpg';
    }

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  asactualrejectHOD() {

  }
}
