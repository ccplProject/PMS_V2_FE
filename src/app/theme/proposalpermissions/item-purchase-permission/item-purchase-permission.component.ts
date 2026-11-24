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
import { ItemPurchasePermissionService } from './item-purchase-permission.service'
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
import * as moment from 'moment';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { checkProjectYearLock, calculateCarryForward } from 'src/app/shared/project-lock.util';

// For fetching values from backend

@Component({
  selector: 'app-item-purchase-permission',
  templateUrl: './item-purchase-permission.component.html',
  styleUrls: ['./item-purchase-permission.component.scss']
})
export class ItemPurchasePermissionComponent implements OnInit {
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

  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  newbtnShow: boolean = false;

  showapprovebtn: boolean = true;
  showrejectbtn: boolean = true;
  //variable to get Id to update
  updateID: number = 0;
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
  proposalData: any;
  //dropdown ngModel variables
  ngduration
  ngmodepurchase
  duration: any[];
  selectSubHead: any[];
  selectHead: any[];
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
  roleMaster: any[]
  ngRoleMaster: any = null
  temprole = []

  ngDate = new Date()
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
    public _employeeRole: EmployeeRoleDropdownService,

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
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()
    this.angForm.controls['ITEM_TYPE'].disable()
    this.angForm.controls['ITEM_HEAD_CODE'].disable()


    this.runTimer();


    this._newProposal.getData().pipe(first()).subscribe((data) => {
      let array = []
      this._newProposal.getFormData(this.id).subscribe(data1 => {
        if (checkProjectYearLock(data1)) {
          this.router.navigateByUrl('/proposalpermissions/requestForItemPurchasePermission');
          return;
        }
        this.proposalData = data1;
        const res1 = data.filter((page1) => data1.SanctionBudgetTran.find(page2 => page1.CODE === page2.ITEM_HEAD_CODE))
        res1.forEach(element => {
          if (element.CODE != 3) {
            array.push(element)
          }
        });
        this.selectHead = array

      })

    });
    this._newProposal.getMODEData().pipe(first()).subscribe((data) => {
      this.selectmodepurchase = data;
    });

    this._employeeRole.getEmployeeRoleList().subscribe(data => {
      data.forEach(element => {
        if (element.value > 9) {
          this.temprole.push(element)
        }
      });
      this.roleMaster = this.temprole;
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
  getcode1(event) {
    if (event == 'Recurring') {
      this.hideshowbutton = true
      this.hideshowbutton1 = true
    } else {
      this.hideshowbutton = false
      this.hideshowbutton1 = true
    }

  }


  getcode(event) {
    this.ngselectSubHead = null
    this.angForm.controls['ExpenditureDone'].reset()
    this.angForm.controls['UsableBalance'].reset()
    this.showfield = true
    this._newProposal.getDatasubitem(event.CODE).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
    });

    // sanction amount
    this._newProposal.getFormData(this.id).subscribe(data => {

      data.SanctionBudgetTran.forEach(element => {

        if (element.ITEM_HEAD_CODE == event.CODE) {

          let finYear
          var sysDate = new Date()
          var year = sysDate.getFullYear();
          var month = new Date().getMonth();
          month > 2 ? finYear = year : finYear = year - 1
          let yr = finYear + 1
          var financeYear = finYear + '-' + yr

          if (element.YEAR == financeYear) {
            data.budgethead.forEach(element1 => {
              if (element1.ITEM_HEAD_CODE == event.CODE) {
                this.angForm.patchValue({
                  'BudgetHead': element1.BUDGET_HEAD,
                })
              }
            })
          }

          this.angForm.patchValue({
            'SanctionedAmount': element.ITEM_COST,
            'ReceivedAmount': element.ITEM_SANC_COST
          })
        }
      });
      this._ItemPurchasePermissionService.getFormData1(data.TRAN_NO).subscribe(request => {

        if (request?.length != 0) {
          let result1 = 0
          this._ItemPurchasePermissionService.getFormData2(data.TRAN_NO).subscribe(result => {
            if (result.length != 0) {
              request.forEach(element => {
                if (result.find(data => data['ITEM_HEAD_CODE'] == element['ITEM_HEAD_CODE'])) {
                  let id = result.find(data => data['ITEM_HEAD_CODE'] == element['ITEM_HEAD_CODE'])
                  result1 = Number(id.ITEM_COST) + result1
                  this.tempres = result1
                } else {
                  result1 = Number(element.ITEM_COST) + result1
                  this.tempres = result1
                }
              });
              let sanction = Number(this.angForm.controls['SanctionedAmount'].value)
              let received = Number(this.angForm.controls['ReceivedAmount'].value)
              const cf = calculateCarryForward(data.SanctionBudgetTran, request, event.CODE);
              this.carryForwardAmount = cf.carryForwardAmount;
              let effectiveReceived = received;
              if (this.carryForwardAmount > 0 && cf.year2Sanction > 0) {
                effectiveReceived = cf.totalAvailableYear2;
              }
              this.tempusebal = effectiveReceived - this.tempres
              this.angForm.patchValue({
                'ExpenditureDone': this.tempres,
                'UsableBalance': this.tempusebal
              })
            } else {

              request.forEach(element => {

                this._ItemPurchasePermissionService.getFormData1(Number(data.TRAN_NO)).subscribe(result => {

                  if (result.length != 0) {
                    if (result.find(data => data['ITEM_HEAD_CODE'] == element['ITEM_HEAD_CODE'])) {
                      // if(element.ITEM_HEAD_CODE == event.CODE)  {
                      let id = result.find(data => data['ITEM_HEAD_CODE'] == element['ITEM_HEAD_CODE'])
                      result1 = Number(id.ITEM_COST) + result1
                      this.tempres = result1
                    }
                  } else {
                    result1 = Number(element.ITEM_COST) + result1
                    this.tempres = result1
                  }
                  let sanction = Number(this.angForm.controls['SanctionedAmount'].value)
                  let received = Number(this.angForm.controls['ReceivedAmount'].value)
                  const cf = calculateCarryForward(data.SanctionBudgetTran, request, event.CODE);
                  this.carryForwardAmount = cf.carryForwardAmount;
                  let effectiveReceived = received;
                  if (this.carryForwardAmount > 0 && cf.year2Sanction > 0) {
                    effectiveReceived = cf.totalAvailableYear2;
                  }
                  this.tempusebal = effectiveReceived - this.tempres
                  this.angForm.patchValue({
                    'ExpenditureDone': this.tempres,
                    'UsableBalance': this.tempusebal
                  })
                })
              });

            }

          })

          this.temexp
          this.tempusebal
        } else {
          const cf = calculateCarryForward(data.SanctionBudgetTran, [], event.CODE);
          this.carryForwardAmount = cf.carryForwardAmount;
          let temp = this.angForm.controls['ReceivedAmount'].value
          if (this.carryForwardAmount > 0 && cf.year2Sanction > 0) {
            temp = cf.totalAvailableYear2;
          }
          this.angForm.patchValue({
            'ExpenditureDone': '0.00',
            'UsableBalance': temp
          })
        }

      })

    })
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

    this.router.navigateByUrl("proposalpermissions/pendingItemPermissionApprovalChannel");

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
      roleMasters: [""],
      CHANN_COMMENT: [""],
      TABLE_COMMENT: [""],
      HOD_COMMENT: ['']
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
    // this.multigrid.forEach((element, index) => {
    //   if (element.ITEM_TYPE == 'Non Recurring') {
    //     this.newarraydata.push(element)
    //     this.multigrid.splice(index, 1);

    //   }
    // });
    if (checkProjectYearLock(this.proposalData)) {
      return;
    }
    const dataToSend = {
      TRAN_NO: this.id,
      TravelData: this.multigrid,
      USER_NAME: result.USERNAME,
      EMP_CODE: result.EMP_CODE,
    }
    this._ItemPurchasePermissionService.postData(dataToSend).subscribe(data1 => {
      this.router.navigate(['/proposalpermissions/pendingItemPermission']);
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.formSubmitted = false;
    });
  }

  temexp
  tempusebal
  tempres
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
  ChannelEmpNAME
  tran_no
  tableName
  statustable: boolean = false
  hodStatus: boolean = false
  hod_status
  griddata1 = []
  //Method for append data into fields
  editClickHandler(TRAN_NO) {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._ItemPurchasePermissionService.getItemdata(Number(TRAN_NO)).subscribe(data => {

      this.tran_no = data[0].TRAN_NO
      if (data.length != 0) {
        if (data[0].HOD_APPROVAL == 0) {
          this.hodStatus = false
        } else {
          this.hodStatus = true

          this.hod_status = data[0].HOD_APPROVAL
        }

        if (data[0].CHANNEL_APPROVAL_ALLOCATION == 2) {
          this.statustable = true
          this.tableName = data[0].TABLE_NAME
        }

        if (data[0].CHANNEL_APPROVAL_ALLOCATION == 1) {
          this.statustable = true
          this.tableName = data[0].TABLE_NAME
          this.angForm.patchValue({
            TABLE_COMMENT: data[0].TABLE_COMMENT
          })
        }
        // this._newProposal.getFormData(TRAN_NO).subscribe(data => {
        if (result.employee[0].empRole.CODE == 2) {
          this.showButtonall = true
          this.showButton = false
          this.UpdateButton = false
        } else if (result.employee[0].empRole.CODE == 4) {
          this.showButtonall = false
          this.showButton = true
          this.UpdateButton = true
        } else {
          this.showButtonall = false
          this.showButton = true
          this.UpdateButton = false
        }

        data.forEach(ele => {
          debugger
          if (ele.CHANNEL_APPROVAL_ALLOCATION == 1) {
            this.UpdateButton = false;
            if (result.employee[0].empRole.APPROV_ACCESS == 1) {

              this._ItemPurchasePermissionService.getChannelApproveData(data[0].CODE).subscribe(res => {
              
                if (res?.length != 0) {
                  res.forEach(ele => {
                    if (data[0].CODE == ele.ITEM_PURCHASE_PERMISSION_ID) {

                      this.channel.push(ele)



                      // console.log("Approval Row:", ele.Priority);
                      if (ele.STATUS_CODE == 1 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority + 1)) {

                        this.ChannelNAME = result.employee[0].empRole.NAME
                        this.ChannelEmpNAME = result.NAME

                        this.showChannel = true
                        this.showChannel1 = false
                        this.showButton = false
                        this.backButton1 = true
                      } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority <= 5) {
                        this.showChannel = false
                        this.showChannel1 = false
                        this.showButton = false
                        this.backButton1 = true
                      } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority) {
                        this.showChannel = false
                        this.showChannel1 = false
                        this.showButton = false
                        this.backButton1 = true
                      }
                      else {
                        this.showChannel = false
                        this.showChannel1 = false
                        this.showButton = false
                        this.backButton1 = true
                      }
                    }
                  })
                } else {
                  if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {

                    this.ChannelNAME = result.employee[0].empRole.NAME
                    this.ChannelEmpNAME = result.NAME

                    this.showChannel = false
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
        this.multigrid = data;


        this.angForm.patchValue({
          'name': data[0].itemTran.SHORT_NAME,
          'department': data[0].itemTran.DEPT_CODE,
          'schemeName': data[0].itemTran.SCHEME_CODE,
          'projectTitle': data[0].itemTran.PROJECT_NAME,
          'fundAgency': data[0].itemTran.AGENCY_CODE,
          'duration': data[0].itemTran.PROJECT_PERIOD,
          'proposedAmt': data[0].itemTran.TRAN_AMOUNT,
          'ITEM_TYPE': data[0].ITEM_TYPE,
          'HOD_COMMENT': data[0].HOD_COMMENT,
          'TABLE_COMMENT': data[0].TABLE_COMMENT

        })
        this.ngselectHead = data[0].ITEM_HEAD_NAME
        this._newProposal.getDatasubitem(data[0].ITEM_HEAD_CODE).pipe(first()).subscribe((data) => {
          this.selectSubHead = data;
        });
        this.temexp = 0
        this.tempusebal = 0
        this._newProposal.getFormData(data[0].TRAN_NO).subscribe(newdata => {
          this.showfield = true

          newdata.SanctionBudgetTran.forEach(element => {
            if (element.ITEM_TYPE == 'Non Recurring') {
              this.griddata1.push(element)
            }
          });
          newdata.SanctionBudgetTran.forEach(element => {
            if (element.ITEM_TYPE == 'Recurring') {
              this.griddata1.push(element)
            }
          });
          newdata.SanctionBudgetTran.forEach(element => {

            if (element.ITEM_HEAD_CODE == data[0].ITEM_HEAD_CODE) {

              let finYear
              var sysDate = new Date()
              var year = sysDate.getFullYear();
              var month = new Date().getMonth();
              month > 2 ? finYear = year : finYear = year - 1
              let yr = finYear + 1
              var financeYear = finYear + '-' + yr

              if (element.YEAR == financeYear) {
                newdata.budgethead.forEach(element1 => {
                  if (element1.ITEM_HEAD_CODE == data[0].ITEM_HEAD_CODE) {
                    this.angForm.patchValue({
                      'BudgetHead': element1.BUDGET_HEAD,
                    })
                  }
                  if (element.ITEM_SUB_HEAD_CODE == data[0].ITEM_SUB_HEAD_CODE) {
                    this.angForm.patchValue({
                      'SanctionedAmount': element.ITEM_SANC_COST_TOTAL,
                      'ReceivedAmount': element.ITEM_SANC_COST
                    })
                  }
                })
              }

            }
          });
          this._ItemPurchasePermissionService.getFormData1(data[0].TRAN_NO).subscribe(request => {

            if (request?.length != 0) {
              let result1 = 0
              this._ItemPurchasePermissionService.getFormData2(data[0].TRAN_NO).subscribe(result => {
                if (result.length != 0) {
                  request.forEach(element => {
                    if (result.find(data1 => (data1.ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE) && (data[0].ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE))) {
                      let id = result.find(data1 => (data1.ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE) && (data[0].ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE))
                      result1 = Number(id.ITEM_COST) + result1
                      this.tempres = result1
                    } else {
                      result1 = Number(element.ITEM_COST) + result1
                      this.tempres = result1
                    }
                  });
                  let sanction = Number(this.angForm.controls['SanctionedAmount'].value)
                  let received = Number(this.angForm.controls['ReceivedAmount'].value)
                  this.tempusebal = received - this.tempres
                  this.angForm.patchValue({
                    'ExpenditureDone': this.tempres,
                    'UsableBalance': this.tempusebal
                  })
                } else {
                  for (let i = 0; i <= request.length - 1; i++) {
                    if (data[0].ITEM_SUB_HEAD_CODE == request[i].ITEM_SUB_HEAD_CODE) {
                      result1 = Number(request[i].ITEM_COST) + result1
                      this.tempres = result1
                    }
                    let sanction = Number(this.angForm.controls['SanctionedAmount'].value)
                    let received = Number(this.angForm.controls['ReceivedAmount'].value)
                    this.tempusebal = received - this.tempres
                    this.angForm.patchValue({
                      'ExpenditureDone': this.tempres,
                      'UsableBalance': this.tempusebal
                    })
                  }


                  // this._ItemPurchasePermissionService.getFormData1(Number(data[0].TRAN_NO)).subscribe(result => {
                  // request.forEach(element => {
                  //   if (result.length != 0) {
                  //     if (result.find(data1 => (data1.ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE) && (data[0].ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE))) {
                  //       let id = result.find(data1 => (data1.ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE) && (data[0].ITEM_SUB_HEAD_CODE == element.ITEM_SUB_HEAD_CODE))
                  //       console.log('id', id)
                  //       result1 = Number(id.ITEM_COST) + result1
                  //       this.tempres = result1
                  //     }
                  //   } else {
                  //     result1 = Number(element.ITEM_COST) + result1
                  //     this.tempres = result1
                  //   }
                  //   let sanction = Number(this.angForm.controls['SanctionedAmount'].value)
                  //   let received = Number(this.angForm.controls['ReceivedAmount'].value)
                  //   this.tempusebal = received - this.tempres
                  //   this.angForm.patchValue({
                  //     'ExpenditureDone': this.tempres,
                  //     'UsableBalance': this.tempusebal
                  //   })
                  // });
                  // })


                }

              })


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
      }
    })
  }


  addNewData() {
    this.showButton = true;
    this.updateShow = false;
    this.newbtnShow = false;
    this.resetForm();
  }


  AddData() {
    const formVal = this.angForm.value;
    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: formVal.ITEM_HEAD_CODE.CODE,
      ITEM_HEAD_NAME: formVal.ITEM_HEAD_CODE.NAME,
      ITEM_SUB_HEAD_CODE: formVal.ITEM_SUB_HEAD_CODE,
      ITEM_SUB_HEAD_NAME: formVal.ITEM_SUB_HEAD_CODE.NAME,
      ITEM_QTY: formVal.ITEM_QTY,
      ITEM_COST: formVal.ITEM_COST,
      ITEM_SELECT_MODE_PURCHASE: formVal.ITEM_SELECT_MODE_PURCHASE.CODE,
      ITEM_SELECT_MODE_PURCHASE_NAME: formVal.ITEM_SELECT_MODE_PURCHASE.NAME,
      Document: this.imageObject
    };

    if (formVal.ITEM_TYPE == "" || formVal.ITEM_TYPE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for type", "info");
    }
    else if (formVal.ITEM_HEAD_CODE == "" || formVal.ITEM_HEAD_CODE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Head", "info");
    }
    else if (formVal.ITEM_SUB_HEAD_CODE == "" || formVal.ITEM_SUB_HEAD_CODE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Sub Head", "info");
    }
    else if (formVal.ITEM_QTY == "" || formVal.ITEM_QTY == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Equipment Quantity", "info");
    }
    else if (formVal.ITEM_COST == "" || formVal.ITEM_COST == null) {
      Swal.fire("Please Insert Mandatory Record for Equipment Cost");
    }
    else {
      const usableBal = Number(this.angForm.controls['UsableBalance']?.value || this.angForm.controls['ReceivedAmount']?.value || this.angForm.controls['SanctionedAmount']?.value || 0);
      const currentGridTotal = this.multigrid.reduce((s, it) => s + Number(it.ITEM_COST || 0), 0);
      const itemCost = Number(formVal.ITEM_COST || 0);
      if (usableBal > 0 && (currentGridTotal + itemCost) > usableBal) {
        Swal.fire({
          icon: 'warning',
          title: 'मर्यादा ओलांडली!',
          text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
          confirmButtonText: 'ठीक आहे',
          confirmButtonColor: '#e0a030'
        });
        return;
      }
      this.multigrid.push(object);
    }


    this.resetgrid()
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
      });
  }
  updateData() {
    let index = this.gridIndex;
    this.showbtn = false;
    this.updateshowbtn = true;
    const formVal = this.angForm.value;
    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: formVal.ITEM_HEAD_CODE.CODE,
      ITEM_SUB_HEAD_CODE: formVal.ITEM_SUB_HEAD_CODE.CODE,
      ITEM_HEAD_NAME: formVal.ITEM_HEAD_CODE.NAME,
      ITEM_SUB_HEAD_NAME: formVal.ITEM_SUB_HEAD_CODE.NAME,
      ITEM_SELECT_MODE_PURCHASE_NAME: formVal.ITEM_SELECT_MODE_PURCHASE_NAME,
      ITEM_QTY: formVal.ITEM_QTY,
      ITEM_COST: formVal.ITEM_COST,
      Document: this.imageObject,
      id: this.gridID
    }
    const usableBal = Number(this.angForm.controls['UsableBalance']?.value || this.angForm.controls['ReceivedAmount']?.value || this.angForm.controls['SanctionedAmount']?.value || 0);
    const otherGridTotal = this.multigrid.reduce((s, it, idx) => idx === index ? s : s + Number(it.ITEM_COST || 0), 0);
    const itemCost = Number(formVal.ITEM_COST || 0);
    if (usableBal > 0 && (otherGridTotal + itemCost) > usableBal) {
      Swal.fire({
        icon: 'warning',
        title: 'मर्यादा ओलांडली!',
        text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
        confirmButtonText: 'ठीक आहे',
        confirmButtonColor: '#e0a030'
      });
      return;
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
    this.angForm.controls['ITEM_TYPE'].reset();
    this.angForm.controls['ITEM_HEAD_CODE'].reset();
    this.angForm.controls['ITEM_SUB_HEAD_CODE'].reset();
    this.angForm.controls['ITEM_QTY'].reset();
    this.angForm.controls['ITEM_COST'].reset();
  }
  // method for travel grid
  AddDatatravel() {
    const formVal = this.angForm.value;
    var object = {
      startTravelPlan: formVal.startTravelPlan,
      EndTravelPlan: formVal.EndTravelPlan,
      Local: formVal.Local,
      ApproxExp: formVal.ApproxExp,
      // StartDate:formVal.StartDate,
      // EndDate:formVal.EndDate,
      // Comment:formVal.Comment,
      // attachletter:formVal.attachletter,
    };

    // this.multitravel.push(object);
    if (formVal.startTravelPlan == "" || formVal.startTravelPlan == null) {
      Swal.fire("Please Insert Mandatory Record for Start Travel Plan");
    }
    else if (formVal.EndTravelPlan == "" || formVal.EndTravelPlan == null) {
      Swal.fire("Please Insert Mandatory Record for End Travel Plan");
    }
    else if (formVal.Local == "" || formVal.Local == null) {
      Swal.fire("Please Insert Mandatory Record for Mode of Travelling");
    }
    else if (formVal.ApproxExp == "" || formVal.ApproxExp == null) {
      Swal.fire("Please Insert Mandatory Record for Equipment Quantity");
    }
    else {
      this.multitravel.push(object);
    }
    this.resettravel();
  }
  edittravel(id) {
    this.gridIndex = id;
    this.gridID = this.multitravel[id].id;
    this.gridTrue = true;
    this.showbtn = false;
    this.editbutton = true;
    this.angForm.patchValue({
      startTravelPlan: this.multitravel[id].startTravelPlan,
      EndTravelPlan: this.multitravel[id].EndTravelPlan,
      Local: this.multitravel[id].Local,
      ApproxExp: this.multitravel[id].ApproxExp,
      // StartDate: this.multitravel[id].StartDate,
      // EndDate: this.multitravel[id].EndDate,
      // Comment: this.multitravel[id].Comment,
      // attachletter: this.multitravel[id].attachletter,
    });
  }
  updateDatatravel() {
    let index = this.gridIndex;
    this.showbtn = false;
    this.updateshowbtn = true;
    const formVal = this.angForm.value;
    var object = {
      startTravelPlan: formVal.startTravelPlan,
      EndTravelPlan: formVal.EndTravelPlan,
      Local: formVal.Local,
      ApproxExp: formVal.ApproxExp,
      // StartDate:formVal.StartDate,
      // EndDate:formVal.EndDate,
      // Comment:formVal.Comment,
      // attachletter:formVal.attachletter,
      id: this.gridID
    }
    this.multitravel[index] = object;
    this.resettravel();
  }
  deltravel(id) {
    this.multitravel.splice(id, 1)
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


  approveTech() {
    let date = new Date()
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;

    const dataToSend = {
      CODE: this.id,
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
        Swal.fire('Success!', 'Proposal Approved Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingItemPermission/']);

        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: 'Success!',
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
    // Swal.fire("info", "Work in progress!!", "info");
  }
  approveHod() {
    let date = new Date()
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;

    const dataToSend = {
      CODE: this.id,
      HOD_COMMENT: formVal.Comment,
      HOD_APPROVAL: 1,
      HOD_APPROVAL_DATE: moment(date).format('DD/MM/YYYY'),
    }

    if (dataToSend.HOD_COMMENT == '' || dataToSend.HOD_COMMENT == undefined || dataToSend.HOD_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Comment', 'warning');
    } else {
      this._ItemPurchasePermissionService.approveHod(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Item Proposal Approved Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingItemPermission/']);
        this.formSubmitted = false;
      },
        error => {
          if (error.error.statusCode == 500) {
            Swal.fire({
              title: 'Success!',
              text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
              icon: 'warning',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            })
            this.router.navigate(['/proposalpermissions/pendingItemPermission/']);
            this.formSubmitted = false;
          }
          else if (error.error.statusCode == 404) {
          }
          else {
            console.log(error)
          }
        })
    }
  }
  rejectHod() {
    let date = new Date()
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;

    const dataToSend = {
      CODE: this.id,
      HOD_COMMENT: formVal.Comment,
      HOD_APPROVAL: 2,
      HOD_APPROVAL_DATE: moment(date).format('DD/MM/YYYY'),
    }

    if (dataToSend.HOD_COMMENT == '' || dataToSend.HOD_COMMENT == undefined || dataToSend.HOD_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Comment', 'warning');
    } else {
      this._ItemPurchasePermissionService.approveHod(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Item Proposal Rejected Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingItemPermission/']);
        this.formSubmitted = false;
      },
        error => {
          if (error.error.statusCode == 500) {
            Swal.fire({
              title: 'Success!',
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
  approveTable() {
    let date = new Date()
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;

    const dataToSend = {
      TRAN_NO: this.id,
      HOD_COMMENT: formVal.Comment,
      HOD_APPROVAL: 1,
      HOD_APPROVAL_DATE: moment(date).format('dd/mm/yyyy'),
      // TECHNICALC_USER_CODE: result.EMP_CODE

    }
    if (dataToSend.HOD_COMMENT == '' || dataToSend.HOD_COMMENT == undefined || dataToSend.HOD_COMMENT == null) {
      Swal.fire('Warning!', 'Please Fill Comment', 'warning');
    } else {
      this._ItemPurchasePermissionService.approveHod(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Proposal Approved Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingItemPermission/']);

        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: 'Success!',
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
        Swal.fire('Success!', 'Proposal Rejected Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingItemPermission/']);

        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: 'Success!',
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
  approve1() {

    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    let dataToSend: any

    if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {
      dataToSend = {
        CODE: this.id,
        TRAN_NO: this.tran_no,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        EMP_NAME: result.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        APPROVED_LAST_PRIORITY: this.ngRoleMaster,
        TRAN_TYPE_CODE: 14,
        SENDER_EMAIL: result.EMAIL,
      }
    } else {
      dataToSend = {
        CODE: this.id,
        TRAN_NO: this.tran_no,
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
    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._ItemPurchasePermissionService.approve2(dataToSend).subscribe(data1 => {

        Swal.fire('Success!', 'Proposal Approved Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingItemPermissionApprovalChannel/']);

        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: 'Success!',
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
  // method for reject
  reject1() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    let dataToSend: any

    if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {
      dataToSend = {
        CODE: this.id,
        TRAN_NO: this.tran_no,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        EMP_NAME: result.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        APPROVED_LAST_PRIORITY: this.ngRoleMaster,
        TRAN_TYPE_CODE: 14,
        SENDER_EMAIL: result.EMAIL,
      }
    } else {
      dataToSend = {
        CODE: this.id,
        TRAN_NO: this.tran_no,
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
    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._ItemPurchasePermissionService.reject2(dataToSend).subscribe(data1 => {

        Swal.fire('Success!', 'Rejected Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingItemPermissionApprovalChannel/']);

        this.formSubmitted = false;

      },
        error => {

          if (error.error.statusCode == 500) {
            Swal.fire({
              title: 'Success!',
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

  submitforchannel($event) {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 1,
      TABLE_COMMENT: formVal.Comment,
      TABLE_NAME: result.NAME
    }

    this._ItemPurchasePermissionService.updateItem(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Item Proposal Allocated Successfully !', 'success');
      this.router.navigate(['/proposalpermissions/pendingItemPermission/']);
      this.formSubmitted = false;

    },
      error => {
        if (error.error.statusCode == 500) {
          Swal.fire({
            title: 'success!',
            text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
            icon: 'warning',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
          this.router.navigate(['/proposalpermissions/pendingItemPermission/']);
          this.formSubmitted = false;
        }
        else if (error.error.statusCode == 404) {
        }
        else {
          console.log(error)
        }
      })

  }

  submitforchannelReject($event) {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 2,
      TABLE_COMMENT: formVal.Comment,
      TABLE_NAME: result.NAME
    }

    this._ItemPurchasePermissionService.updateItem(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Item Proposal Rejected Successfully !', 'success');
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

  urlMap1: SafeResourceUrl
  documentUrl = this.url + '/'

  viewImagePreviewdata(ele, CODE) {
    this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

  update() {
    this.formSubmitted = true;
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    const dataToSend = {
      TravelData: this.multigrid,
      TRAN_NO: this.tran_no
    }
    this._ItemPurchasePermissionService.postUpdateData(dataToSend).subscribe(data1 => {
      this.router.navigate(['/proposalpermissions/pendingItemPermission']);
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.formSubmitted = false;
    });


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




