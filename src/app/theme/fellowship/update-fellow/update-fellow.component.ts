import { AfterViewInit, Component, ElementRef, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
import { NgSelectConfig } from "@ng-select/ng-select";
// Used to Call API
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { FellowFormService } from '../fellow-form/fellow-form.service'
import { ActivatedRoute, Router } from '@angular/router';

import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { first } from 'rxjs/operators';
import { DataTableDirective } from 'angular-datatables';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { allowanceDropdownService } from "../../../shared/Dropdown/allowance.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import * as moment from 'moment';
import { TreeviewModule } from 'ngx-treeview';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { withFileToken } from 'src/app/shared/file-url';
// datatable Properties for datatable response
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
// For fetching values from backend

@Component({
  selector: 'app-update-fellow',
  templateUrl: './update-fellow.component.html',
  styleUrls: ['./update-fellow.component.scss']
})
export class UpdateFellowComponent implements OnInit {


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
  ngDate = new Date()
  showapprovebtn: boolean = true
  showrejectbtn: boolean = true
  //variable to get Id to update
  updateID: number = 0;
  maxDate: Date;
  minDate: Date;
  bsValue
  disabledate
  // variable for date
  datemax: string;
  //grid, joint ac and attorney variables
  gridID: number;
  gridIndex: number;
  multigrid = [];
  multigrid1 = [];

  multitravel = [];
  selectaddbtn
  gridShowButton: boolean = true;
  gridShowButton1: boolean = true;
  gridUpdateShow: boolean = false;
  gridUpdateShow1: boolean = false;
  gridTrue: boolean;
  editbutton: boolean;
  date;
  dtExportButtonOptions: any = {};
  dtElement: DataTableDirective;
  dtTrigger: Subject<any> = new Subject();
  page: number = 1;
  //filter variable
  filterData = {};
  ngtablename: any = null

  timeLeft = 5;
  isShowntable: boolean = true; // show by default
  isShownform: boolean = false; // hidden by default
  tables: any[]


  //dropdown ngModel variables
  ngallowance: any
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
  allowance: any[];
  channel = []
  documentMaster2 = []
  documentMaster3 = []
  documentMaster = []
  isImgPreview: boolean = false
  documentMaster1 = []

  @Input() childMessage: string;
  myDiv: any;
  ProposalData: any;
  id: any;
  ngRoleMaster: any = null
  roleMaster: any[]
  temprole = []

  constructor(
    private http: HttpClient,
    public router: Router,
    private _service: FellowFormService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    private config: NgSelectConfig,
    // for dropdown
    public sanitizer: DomSanitizer,
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public _allowanceDropdown: allowanceDropdownService,
    private _newProposal: NewProposalService,
    public _documentDropdown: DocumentDropdownService,
    public _employeeRole: EmployeeRoleDropdownService,
  ) {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
    this.editClickHandler(this.id)

    this.maxDate = new Date();
     this.maxDate.setDate(this.maxDate.getDate());
 
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
  }
  ngOnInit(): void {
    this.createForm();


    this.runTimer();


    this._service.getAllownce().pipe(first()).subscribe((data) => {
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
        if (element.name == 5) {
          this.documentMaster1.push(element);
        }
      })
      this.documentMaster = this.documentMaster1;

      data.forEach(element => {
        
        if (element.name == 11) {
          this.documentMaster3.push(element);
        }
      })
      this.documentMaster2 = this.documentMaster3;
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

  runTimer() {
    const timer = setInterval(() => {
      this.timeLeft -= 1;
      if (this.timeLeft === 0) {
        clearInterval(timer);
      }
    }, 1000);
  }


  allowanceGrid = []
  backButton: boolean = false
  // for navigate form to pending approval
  Back() {
    this.router.navigate(['/fellowship/pendingFellowshipPermission']);
  }

  Backapproved() {
    this.router.navigate(['/fellowship/approvedFellowship']);
  }

  BackChannel() {
    this.router.navigate(['/fellowship/PendingFellowshipRequestForApproval']);
  }

  createForm() {
    this.angForm = this.fb.group({
      name: ["", [Validators.pattern, Validators.required]],
      department: ["", [Validators.pattern, Validators.required]],
      schemeName: ["", [Validators.pattern, Validators.required]],
      projectTitle: ["", [Validators.pattern, Validators.required]],
      fundAgency: ["", [Validators.pattern, Validators.required]],
      duration: ["", [Validators.pattern, Validators.required]],
      proposedAmt: ["", [Validators.pattern, Validators.required]],
      StartDate: [""],
      Enddate: [""],
      fellowship: [""],
      Allowance: [""],
      estimatedCost: [""],
      BudgetHead: [""],
      SanctionedAmount: [""],
      ReceivedAmount: [""],
      ExpenditureDone: [""],
      UsableBalance: [""],
      fname: [""],
      joiningdate: [""],
      Appdate: [""],
      Mfellowship: [""],
      Mfellowshipa: [""],
      Mfellowshipb: [""],
      Mfellowshipc: [""],
      fellowshipa: [""],
      attachletter: [""],
      TravelPurpose: [""],
      TOTAL_AMT: ["",],
      ALLOWANCE: ["",],
      TOTAL_PYMT: ["",],
      Enter_Comment: ["",],
      allowanceAmount: [""],
      EMAIL: [''],
      CONTACT: [''],
      DATE: [''],
      DEPT_COMMENT: [''],
      roleMasters: [''],
      CHANN_COMMENT: [''],
      usablebalance: [""],
      expenditure: [""],
      receivedamt: [""],
      sanctionamt: [""],
      budgetHead: [""],
      HOD_COMMENT: [""],
      TABLENAME: [""],
    });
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

  selectedImagePreview: string = "";
  // viewImagePreview(ele, id) {
  //   for (const [key, value] of Object.entries(this.selectedImgArrayDetails)) {
  //     let jsonObj = value;
  //     Object.keys(jsonObj).forEach(key => {
  //       this.isImgPreview = true
  //       this.selectedImagePreview = jsonObj[key];
  //       this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedImagePreview);
  //     });
  //   }
  // }

  // Method to insert data into database through NestJS
  
  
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
  
  
  
  
  submit(event) {
    event.preventDefault();
    this.formSubmitted = true;
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
     const formVal = this.angForm.value;
    const dataToSend = {
      USER_NAME: result.USERNAME,
      TRAN_NO: this.id,
      NAME: formVal.fname,
      JOINING_DATE: moment(formVal.joiningdate).format('DD/MM/YYYY'),
      END_DATE: moment(formVal.Appdate).format('DD/MM/YYYY'),
      FELLOWSHIP: formVal.Mfellowship,
      PROJECT_OWNER_ID: result.EMP_CODE,
      Allownce: this.allowanceGrid,
      File: this.imageObject,
      EMP_CODE: result.EMP_CODE,
      EMAIL: formVal.EMAIL,
      CONTACT: formVal.CONTACT

    }
    Swal.fire('Success!', 'Success !', 'success');
    this._service.postData(dataToSend).subscribe(data1 => {

      this.router.navigate(['/fellowship/pendingFellowshipPermission']);
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.formSubmitted = false;

    });
  }

  //Method for append data into fields
  showChannel: boolean = false
  ChannelNAME
  imageObject1 = new Array();
  selectedImgArrayDetails1 = [];
  selectedImagePreview1: string = "";
  channelMessage: boolean = false
  showChannel1: boolean = false
  receitno
  paymentno
  rpdate
  budgetData = []
  backBudegetButton: boolean = false
  addBudegetButton: boolean = false
  showtable: boolean = false
  showtable1: boolean = false
  documentUrl = this.url + '/'
  proposeDoc = []
  urlMap: SafeResourceUrl
  griddata = [];
  priority
  CODE
  tran_no
  UpdateButton: boolean = false
  backapprovedButton: boolean = false
  manpower
  temexp
  tempusebal
  tempres
  AddDate
  editClickHandler(CODE) {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this._service.getFormData1(CODE).subscribe(data => {
      this.showButton = true;
      this.backButton = true;
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.UpdateButton = false;
        if (result.employee[0].empRole.APPROV_ACCESS == 1) {
          this.tran_no = data.fellowTran.TRAN_NO
          this._service.getChannelApproveData(CODE).subscribe(res => {

            if (res?.length != 0) {
              res.forEach(ele => {
                if (CODE == ele.FELLOW_ID) {
                  this.channel.push(ele)
                  if (ele.STATUS_CODE == 1 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority + 1)) {
                    this.ChannelNAME = result.employee[0].empRole.NAME
                    this.showChannel = true
                    this.showChannel1 = false
                    this.channelMessage = false
                  } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority <= 5) {
                    this.showChannel = false
                    this.channelMessage = false
                    this.showChannel1 = false
                  } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority) {
                    this.showChannel = false
                    this.channelMessage = false
                    this.showChannel1 = false
                  }
                  else {
                    this.showChannel = false
                    this.channelMessage = true
                    this.showChannel1 = false
                  }
                }
              })
            } else {
              if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {
                this.ChannelNAME = result.employee[0].empRole.NAME
                this.showChannel = true
                this.channelMessage = false
                this.showChannel1 = true

              } else {
                this.showChannel = false
                this.channelMessage = false
                this.showChannel1 = false
              }
            }
          })

        } else {
          this.showButton = true
          this.showChannel = false
          this.channelMessage = false
          this.showtable = false
          this.showtable1 = false
        }
      } else {
        this.UpdateButton = true;
      }
      this.updateID = data.TRAN_NO;
      this.allowanceGrid = data.fellowI
      this.angForm.patchValue({
        'name': data.fellowTran.SHORT_NAME,
        'department': data.fellowTran.DEPT_CODE,
        'schemeName': data.fellowTran.SCHEME_CODE,
        'projectTitle': data.fellowTran.PROJECT_NAME,
        'fundAgency': data.fellowTran.AGENCY_CODE,
        'duration': data.fellowTran.PROJECT_PERIOD,
        'proposedAmt': data.fellowTran.TRAN_AMOUNT,
        'GRIDDATA': this.griddata,
        'fname': data.NAME,
        'joiningdate': data.JOINING_DATE,
        'Appdate': data.END_DATE,
        'Mfellowship': data.FELLOWSHIP,
        'EMAIL': data.EMAIL,
        'CONTACT': data.CONTACT
      })
      this._newProposal.getFormData(data.fellowTran.TRAN_NO).subscribe(res => {
        this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data1) => {
          this.selectHead = data;
          data1.forEach(element => {
            if (element.value == 2) {
              this.manpower = element.value
            }
          });
          res.SanctionBudgetTran.forEach(element => {
            if (element.ITEM_HEAD_CODE == this.manpower) {
              let finYear
              var sysDate = new Date()
              var year = sysDate.getFullYear();
              var month = new Date().getMonth();
              month > 2 ? finYear = year : finYear = year - 1
              let yr = finYear + 1
              var financeYear = finYear + '-' + yr
              if (element.YEAR == financeYear) {
                let amount1 = (Number(this.angForm.controls['budgetHead'].value)).toFixed(2)
                this.angForm.patchValue({
                  'budgetHead': element.BUDGET_HEAD,
                  'sanctionamt': element.ITEM_COST,
                  'receivedamt': element.ITEM_SANC_COST
                })
              }
            }
          });

          this._service.gettranFellow(data.fellowTran.TRAN_NO).subscribe(request => {
            if (request?.length != 0) {
              let result1 = 0
              request.forEach(element => {
                result1 = Number(element.TOTAL_PAYMENT) + result1
                this.tempres = result1
              })
              let sanction = Number(this.angForm.controls['sanctionamt'].value)
              let received = Number(this.angForm.controls['receivedamt'].value)
              this.tempusebal = received - this.tempres
              this.angForm.patchValue({
                'expenditure': this.tempres,
                'usablebalance': this.tempusebal
              })
            } else {
              let temp = this.angForm.controls['receivedamt'].value
              this.angForm.patchValue({
                'expenditure': '0.00',
                'usablebalance': temp
              })
            }
          })
        });
      })
      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })
      this.imageObject = []
      this.selectedImgArrayDetails = []
 
      let selectedObj = {};
      let id = data.CODE;
      this.CODE = data.CODE
      selectedObj[id] = withFileToken(environment.base_url + '/' + data.ATTACHMENT);
      this.selectedImagePreview = selectedObj[id];
      this.imageObject.push(selectedObj)
      this.selectedImgArrayDetails.push(selectedObj);
     })
  }

  update($event) {
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    let data = this.angForm.value;
    const formVal = this.angForm.value;
    const dataToSend = {
      USER_NAME: result.USERNAME,
      TRAN_NO: this.updateID,
      NAME: formVal.fname,
      JOINING_DATE: formVal.joiningdate,
      END_DATE: formVal.Appdate,
      FELLOWSHIP: formVal.Mfellowship,
      PROJECT_OWNER_ID: result.EMP_CODE,
      Allownce: this.allowanceGrid,
      File: this.imageObject,
      EMP_CODE: result.EMP_CODE,
      EMAIL: formVal.EMAIL,
      CONTACT: formVal.CONTACT,
      CODE: this.CODE,
      delAllowanceGrid: this.delAllowanceGrid
    }
    this._service.updateData(dataToSend).subscribe(() => {

      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.router.navigate(['/fellowship/pendingFellowshipPermission']);
      this.showButton = true;
      this.updateShow = false;
      this.newbtnShow = false;


      this.resetForm();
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
    this._service.updateData(data).subscribe(() => {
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
        this._service.deleteData(id).subscribe(data1 => {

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
  addAllowance() {

    const formVal = this.angForm.value;
    this.gridUpdateShow = false
    let ng = this.ngallowance
    let obj = {
      ALLOWANCE_NAME: formVal.fellowshipa.NAME,
      ALLOWANCE_ID: formVal.fellowshipa.CODE,
      ALLOWANCE_AMOUNT: (Number(formVal.allowanceAmount)).toFixed(2),


    }
    this.allowanceGrid.push(obj)

    this.resetAllownce()
  }

  resetAllownce() {
     this.ngallowance = null;
    this.angForm.controls['allowanceAmount'].reset()
  }

  selectaddbtn1: boolean = false

  editgrid1(id) {
    this.gridShowButton = false
    this.gridUpdateShow = true
    this.gridIndex = id;
    this.gridID = this.allowanceGrid[id].fellowIallowance.CODE;

    this.ngallowance = this.allowanceGrid[id].ALLOWANCE_ID
    this.angForm.patchValue({
      fellowshipa: this.allowanceGrid[id].fellowIallowance.NAME,
      allowanceAmount: (Number(this.allowanceGrid[id].ALLOWANCE_AMOUNT)).toFixed(2),

    });
  }

  updategridData1() {
    let index = this.gridIndex;
    this.gridShowButton = true
    this.gridUpdateShow = false
    const formVal = this.angForm.value;
    var object = {
      ALLOWANCE_NAME: formVal.fellowshipa.NAME,
      ALLOWANCE_ID: formVal.fellowshipa.CODE,
      ALLOWANCE_AMOUNT: formVal.allowanceAmount,
      id: this.gridID,
    };
    if (typeof (formVal.fellowshipa) == 'string') {
      object['ALLOWANCE_NAME'] = formVal.fellowshipa
    }
    else {
      object['ALLOWANCE_NAME'] = formVal.fellowshipa.NAME
    }
    this.allowanceGrid[index] = object;
    this.resetAllownce()
  }

  delAllowanceGrid = []
  // method for delete data in grid
  delgrid1(id) {
    
    this.delAllowanceGrid.push(this.allowanceGrid[id])
    this.allowanceGrid.splice(id, 1);
  }

  // method for add new data in grid
  AddgridData() {
    const formVal = this.angForm.value;
    var object = {
      StartDate: moment(formVal.StartDate).format('DD/MM/YYYY'),
      Enddate: moment(formVal.Enddate).format('DD/MM/YYYY'),
      fellowship: formVal.fellowship,
    };

    if (formVal.StartDate == "" || formVal.StartDate == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for type!", "error");
    } else if (formVal.Enddate == "" || formVal.Enddate == null) {
      Swal.fire(
        "Warning!",
        "Please Insert Mandatory Record for Head!",
        "info"
      );
    } else if (formVal.fellowship == "" || formVal.fellowship == null) {
      Swal.fire(
        "Warning!",
        "Please Insert Mandatory Record for Sub Head!",
        "info"
      );
    }
    else {
      this.multigrid.push(object);
    }
    this.resetgrid();
  }
  // method for add new data in grid
  AddgridData1() {
    const formVal = this.angForm.value;
    var object = {

      ALLOWANCE: formVal.ALLOWANCE,
      TOTAL_AMT: formVal.TOTAL_AMT,



    };

    if (formVal.ALLOWANCE == "" || formVal.ALLOWANCE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for type!", "error");
    } else if (formVal.TOTAL_AMT == "" || formVal.TOTAL_AMT == null) {
      Swal.fire(
        "Warning!",
        "Please Insert Mandatory Record for Head!",
        "info"
      );
    }
    else {
      this.multigrid1.push(object);
    }
    this.resetgrid();
  }
  // method for add new data in grid
  editgrid(id) {
    this.gridIndex = id;
    this.gridID = this.multigrid[id].id;
    this.gridTrue = true;
    this.gridShowButton = false;
    this.gridUpdateShow = true;
    this.editbutton = true;
    this.angForm.patchValue({
      StartDate: this.multigrid[id].StartDate,
      Enddate: this.multigrid[id].Enddate,
      fellowship: this.multigrid[id].fellowship,
      ALLOWANCE: this.multigrid[id].ALLOWANCE,
      TOTAL_AMT: this.multigrid[id].TOTAL_AMT,

    });
  }

  // method for update existing data in grid using id
  updategridData() {
    let index = this.gridIndex;
    this.gridShowButton = false;
    this.gridUpdateShow = true;
    const formVal = this.angForm.value;
    var object = {
      StartDate: formVal.StartDate,
      Enddate: formVal.Enddate,
      fellowship: formVal.fellowship,


      id: this.gridID,
    };
    this.multigrid[index] = object;
    this.resetgrid();
  }


  // method for delete data in grid
  delgrid(id) {
    this.multigrid.splice(id, 1);
  }


  // method for reset  grid
  resetgrid() {
    this.angForm.controls["StartDate"].reset();
    this.angForm.controls["Enddate"].reset();
    this.angForm.controls["fellowship"].reset();
     this.angForm.controls["ALLOWANCE"].reset();
    this.angForm.controls["TOTAL_AMT"].reset();


  }
  // Method for add decimal point and INR symbol
  decimalAllContent($event) {
    let value = Number($event.target.value);
    let data = value.toFixed(2);
    $event.target.value = data;
  }
  // for counter 1 to 100
  counter(i: number) {
    return new Array(i);
  }
  // Reset Function
  resetForm() {
    this.createForm();

    this.ngduration = null
    this.ngallowance = null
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
  ngAfterViewInit(): void {
    this.dtTrigger.next(undefined);
    this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      $('#tablefiltertable tfoot tr').appendTo('#tablefiltertable thead');
      dtInstance.columns().every(function () {
        const that = this;
        $('input', this.footer()).on('keyup change', function () {
          if (this['value'] != '') {
            that
              .search(this['value'])
              .draw();
          } else {
            that
              .search(this['value'])
              .draw();
          }
        });
      });
    });
  }

  selectedDuration
  getDuration(event) {
    if (this.angForm.controls["department"] != null) {
      this.formSubmitted = false;
    }
    this.selectedDuration = event.$ngOptionLabel
  }
  totalPayment: number = 0

  getTotalPayment() {

    this.multigrid1.forEach(element => {
      this.totalPayment = this.totalPayment + Number(element.TOTAL_AMT)
    });
    this.multigrid.forEach(element => {
      this.totalPayment = this.totalPayment + Number(element.fellowship)
    })
  }

  submitforHod($event) {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      HOD_APPROVAL: 1,
      HOD_COMMENT: formVal.HOD_COMMENT
    }

    this._service.updateFellowHOD(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Proposal Allocated Successfully !', 'success');
      this.router.navigate(['/fellowship/pendingFellowshipPermission']);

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

  hodreject() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.formSubmitted = true;

    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      HOD_APPROVAL: 2,
      HOD_COMMENT: formVal.HOD_COMMENT
    }

    this._service.updateFellowHOD(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Proposal Rejected Successfully !', 'success');
      this.router.navigate(['/fellowship/pendingFellowshipPermission']);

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

  submitforchannel($event) {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 1,
      TABLE_COMMENT: formVal.TABLE_COMMENT
    }

    this._service.updatechannel(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Proposal Allocated Successfully !', 'success');
      this.router.navigate(['/fellowship/pendingFellowshipPermission']);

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

  submitdept($event) {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      DEPARTMENT_TABLE_ALLOCATION_STATUS: 1,
      DEPARTMENT_ALLOCATED_TABLE: this.ngtablename,
      DEPT_COMMENT: formVal.DEPT_COMMENT
    }

    this._service.updateFellowTable(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Proposal Allocated Successfully !', 'success');
      this.router.navigate(['/fellowship/pendingFellowshipPermission']);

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

  deptreject() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

    const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 2,
      TABLE_COMMENT: formVal.TABLE_COMMENT
    }

    this._service.updatechannel(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Proposal Rejected Successfully !', 'success');
      this.router.navigate(['/fellowship/pendingFellowshipPermission']);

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

  approve() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    let dataToSend: any
    if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {
      dataToSend = {
        TRAN_NO: this.tran_no,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        APPROVED_LAST_PRIORITY: this.ngRoleMaster,
        TRAN_TYPE_CODE: 5,
        FELLOW_ID: this.id,
      }
    } else {
      dataToSend = {
        TRAN_NO: this.tran_no,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        FELLOW_ID: this.id,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
      }
    }


    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._service.approve(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Proposal Approved Successfully !', 'success');
        this.router.navigateByUrl("/fellowship/PendingFellowshipRequestForApproval");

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
  // method for reject
  reject() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      FELLOW_ID: this.id,
      TRAN_NO: this.tran_no,
      EMP_CODE: result.EMP_CODE,
      Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
      EMP_ROLE_NAME: result.employee[0].empRole.NAME,
      role: result.employee[0].empRole.CODE,
      DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
      USER_NAME: result.USERNAME,
    }
    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._service.reject(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Proposal Rejected Successfully !', 'success');
        this.router.navigateByUrl("/fellowship/PendingFellowshipRequestForApproval");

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
}
