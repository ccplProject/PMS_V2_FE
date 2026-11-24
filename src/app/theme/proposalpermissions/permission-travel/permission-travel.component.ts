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
import * as moment from 'moment';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';

interface REQTRAVELPER {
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
  TRAVEL_FROM: string;
  TRAVEL_TO: string;
  TRAVEL_MODE_ID: string;
  APPROX_EXPENDITURE: string;
  TRAVEL_START_DATE: string;
  TRAVEL_END_DATE: string;
  COMMENT: string;
  attachletter: string;
}
@Component({
  selector: 'app-permission-travel',
  templateUrl: './permission-travel.component.html',
  styleUrls: ['./permission-travel.component.scss']
})
export class PermissionTravelComponent implements OnInit {
  // new-proposal component
  @ViewChild(NewProposalComponent) child: NewProposalComponent;
  //input field autofocus
  @ViewChild("autofocus") myInputField: ElementRef;
  // api
  url = environment.base_url;
  burl1 = environment.base_url1;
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
  showButton1: boolean = false;
  nomineeTrue: boolean;
  editbutton: boolean
  //variable to get Id to update
  updateID: number = 0;
  temprole = []
  roleMaster: any[]
  // for table grid
  multitravel = [];
  multitravelName = [];
  ngRoleMaster: any = null
  tables: any[]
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
  showFields: boolean = false;
  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },

  ];
  tableattach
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
  ngtablename: any = null
  fundAgencyname: any[];
  duration: any[];
  departmentname: any[];
  schemename: any[];
  selectHead: any[];
  selectSubHead: any[];
  selectedmode
  documentMaster1 = []
  documentMaster = []
  documentMaster2 = []
  id
  ngDate = new Date()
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
    private _newProposal: NewProposalService,
    public router: Router,
    public _employeeRole: EmployeeRoleDropdownService,


  ) {

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
    // this.maxDate = new Date();
    // this.maxDate.setDate(this.maxDate.getDate());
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

      data.forEach(element => {
        // 
        if (element.name == 11) {
          this.documentMaster1.push(element);
        }
      })
      this.documentMaster2 = this.documentMaster1;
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
  /**
 * @viewform function for edit button clicked
 */

  viewform(info: any): void {
    this.isShowntable = !this.isShowntable;
    this.isShownform = !this.isShownform;

  }
  Back() {
    this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");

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
      DATE: [""],
      usablebalance: [""],
      expenditure: [""],
      receivedamt: [""],
      sanctionamt: [""],
      budgetHead: [""],
      travelName: [""],
      DEPT_COMMENT: [""],
      CHANN_COMMENT: [""],
      roleMasters: [""],
      HOD_COMMENT: [""],
      TABLENAME: [""],
      TABLE_COMMENT: ['']
    });
    this.angForm.controls['department'].disable()
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()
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
    const dataToSend = {
      TRAN_NO: this.id,
      ItemData: this.multitravel,
      USER_NAME: result.USERNAME,
      'EMP_CODE': result.EMP_CODE,

    }
    this._RequestTravelPermissionService.postData(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.router.navigateByUrl("/proposalpermissions/requestTravelPermission");
      this.formSubmitted = false;

    });

    this.resetForm();
    // this.ngduration = null
  }
  update($event) {
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    let data = this.angForm.value;
    data['TRAN_NO'] = this.id,
      data['TravelData'] = this.multitravel,
      data['USER_NAME'] = result.USERNAME,
      data['EMP_CODE'] = result.EMP_CODE,
      data['delgriddata'] = this.delgriddata,
      data['CODE'] = this.tranamecode

    this._RequestTravelPermissionService.updateData(data).subscribe(() => {
      this.router.navigateByUrl("/proposalpermissions/requestTravelPermission");
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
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


    let amount = (Number(this.angForm.controls['APPROX_EXPENDITURE'].value)).toFixed(2)
    var object = {
      TRAVEL_FROM: formVal.TRAVEL_FROM,
      TRAVEL_TO: formVal.TRAVEL_TO,
      TRAVEL_MODE_ID: formVal.TRAVEL_MODE_ID.CODE,
      TRAVEL_MODE_NAME: formVal.TRAVEL_MODE_ID.NAME,
      APPROX_EXPENDITURE: amount,
      TRAVEL_START_DATE: (formVal.TRAVEL_START_DATE == '' || formVal.TRAVEL_START_DATE == 'Invalid date' || formVal.TRAVEL_START_DATE == undefined) ? date = '' : date = moment(formVal.TRAVEL_START_DATE).format('DD/MM/YYYY'),
      TRAVEL_END_DATE: (formVal.TRAVEL_END_DATE == '' || formVal.TRAVEL_END_DATE == 'Invalid date' || formVal.TRAVEL_END_DATE == undefined) ? date1 = '' : date1 = moment(formVal.TRAVEL_END_DATE).format('DD/MM/YYYY'),
      COMMENT: formVal.COMMENT,
      Document: this.imageObject
    };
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
    else if (formVal.APPROX_EXPENDITURE == "" || formVal.APPROX_EXPENDITURE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for  Approx Expenditure", "info");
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
    var object = {
      TRAVEL_FROM: formVal.TRAVEL_FROM,
      TRAVEL_TO: formVal.TRAVEL_TO,
      TRAVEL_MODE_ID: formVal.TRAVEL_MODE_ID.CODE,
      TRAVEL_MODE_NAME: formVal.TRAVEL_MODE_ID.NAME,
      APPROX_EXPENDITURE: formVal.APPROX_EXPENDITURE,
      TRAVEL_START_DATE: (formVal.TRAVEL_START_DATE == '' || formVal.TRAVEL_START_DATE == 'Invalid date' || formVal.TRAVEL_START_DATE == undefined) ? date = '' : date = moment(formVal.TRAVEL_START_DATE).format('DD/MM/YYYY'),
      TRAVEL_END_DATE: (formVal.TRAVEL_END_DATE == '' || formVal.TRAVEL_END_DATE == 'Invalid date' || formVal.TRAVEL_END_DATE == undefined) ? date1 = '' : date1 = moment(formVal.TRAVEL_END_DATE).format('DD/MM/YYYY'), COMMENT: formVal.COMMENT,
      Document: this.imageObject,
      CODE: this.nomineeID
    }
    this.multitravel[index] = object;
    this.resettravel();
    this.showbtn = true;
    this.updateshowbtn = false;
  }
  delgriddata = []
  deltravel(id) {
    //
    this.delgriddata.push(this.multitravel[id])
    this.multitravel.splice(id, 1);
  }

  // delgrid1(id) {

  // }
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
    this.showImage = false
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


  iconList = [
    { type: "xlsx", icon: "fa fa-file-excel-o" },
    { type: "pdf", icon: "fa fa-file-pdf-o" },
    { type: "jpg", icon: "fa fa-file-image-o" },
  ];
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
  // carmodeoff($event){

  //   // if(this.FormControl('Car'))
  //   this.isCarform = false
  // }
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

  documentUrl = this.url + '/'
  proposeDoc = []
  urlMap1: SafeResourceUrl
  urlMapnew: SafeResourceUrl
  viewImagePreviewdata(ele, CODE) {
    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }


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

            this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);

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
  backButton1: boolean = false
  showChannel: boolean = false
  ChannelNAME
  ChannelEmpNAME
  channel = [];
  imageObject1 = new Array();
  selectedImgArrayDetails1 = [];
  selectedImagePreview1: string = "";
  channelMessage: boolean = false
  showChannel1: boolean = false
  showButtonall: boolean = false
  travelId
  temexp
  tempusebal
  tempres
  tranamecode
  temtran_no
  AddDate
  showdata: boolean = false
  statustable: boolean = false
  hodremark: boolean = false
  hidetablebut: boolean = false
  tableName
  hod_status
  griddata1 = []
  editClickHandler(CODE) {
    this.showButton = false
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this._RequestTravelPermissionService.gettraveldata(Number(CODE)).subscribe(data1 => {
      this.tableattach = data1[0].tabletravelattach

      this.tranamecode = data1[0].CODE
      this.temtran_no = data1[0].TRAN_NO
      if (data1.length != 0) {

        this.hodremark = true
        this.hod_status = data1[0].HOD_APPROVAL
        if (data1[0].CHANNEL_APPROVAL_ALLOCATION == 1) {
          this.statustable = true
          this.hidetablebut = false
          this.tableName = data1[0].TABLE_NAME
          this.angForm.patchValue({
            TABLE_COMMENT: data1[0].TABLE_COMMENT
          })
        } else if (data1[0].CHANNEL_APPROVAL_ALLOCATION == 2) {
          this.hidetablebut = true
          // this.statustable = true
          // this.showdata = true
        } else {
          this.hidetablebut = true

          this.statustable = false
        }

        this._newProposal.getFormData(data1[0].TRAN_NO).subscribe(data => {

          this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');
          data1.forEach(element => {
            if (element.HOD_APPROVAL == 1) {
              this.showdata = false
              this.UpdateButton = false
              if (element.CHANNEL_APPROVAL_ALLOCATION == 1) {
                this.UpdateButton = false;
                this.backButton = true
                if (result.employee[0].empRole.APPROV_ACCESS == 1) {
                  let obj = {
                    TRAN_NO: data.TRAN_NO,
                    TRAVEL_PERMISSION_ID: this.id
                  }
                  this._RequestTravelPermissionService.getChannelApproveData(obj).subscribe(res => {
                    if (res?.length != 0) {
                      res.forEach(ele => {
                        if (this.id == ele.TRAVEL_PERMISSION_ID) {
                          this.channel.push(ele)
                          if (ele.STATUS_CODE == 1 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority + 1)) {
                            this.ChannelNAME = result.employee[0].empRole.NAME
                            this.ChannelEmpNAME = result.NAME
                            this.showChannel = true
                            this.showChannel1 = false
                            this.channelMessage = false
                            this.showButton = false
                            this.backButton = false
                            this.backButton1 = true
                          } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority <= 9) {
                            if (ele.STATUS_CODE == 2 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority - 1)) {
                              this.ChannelNAME = result.employee[0].empRole.NAME
                              this.ChannelEmpNAME = result.NAME
                              this.showChannel = true
                              this.showChannel1 = false
                              this.channelMessage = false
                              this.backButton = false
                              this.backButton1 = true
                            } else if (ele.STATUS_CODE == 2 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9)) {
                              this.ChannelNAME = result.employee[0].empRole.NAME
                              this.ChannelEmpNAME = result.NAME
                              this.showChannel = true
                              this.channelMessage = false
                              this.showChannel1 = false
                              this.backButton = false
                              this.backButton1 = true
                            } else {
                              this.showChannel = false
                              this.channelMessage = false
                              this.showChannel1 = false
                              this.backButton = false
                              this.backButton1 = true
                            }


                            // this.showChannel = false
                            // this.channelMessage = false
                            // this.showChannel1 = false
                            // this.showButton = false
                            // this.backButton = false
                            // this.backButton1 = true
                          } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority) {
                            this.showChannel = false
                            this.channelMessage = false
                            this.showChannel1 = false
                            this.showButton = false
                            this.backButton = false
                            this.backButton1 = true
                          } else if (ele.STATUS_CODE == 2 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority - 1)) {
                            this.ChannelNAME = result.employee[0].empRole.NAME
                            this.ChannelEmpNAME = result.NAME
                            this.showChannel = true
                            this.showChannel1 = false
                            this.channelMessage = false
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
                        } else {
                          if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {

                            this.ChannelNAME = result.employee[0].empRole.NAME
                            this.ChannelEmpNAME = result.NAME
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
                      // })
                    } else {
                      if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {

                        this.ChannelNAME = result.employee[0].empRole.NAME
                        this.ChannelEmpNAME = result.NAME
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

                }

              } else if (element.CHANNEL_APPROVAL_ALLOCATION == 2) {
                if (element.STATUS_CODE == 2) {
                  this.showButton = false
                  this.UpdateButton = false
                  this.backButton = false
                } else {
                  this.showButtonall = false
                  this.showButton = false
                  this.UpdateButton = true
                  this.backButton = true
                  this.showdata = true
                  this.hodremark = false
                  this.statustable = true
                }
                // this.UpdateButton = true;
              }
            } else {
              this.showButtonall = false

              if (element.HOD_APPROVAL == 0 || element.HOD_APPROVAL == null) {
                if (result.employee[0].empRole.CODE == 4) {
                  this.UpdateButton = true
                  this.backButton = true
                  this.showdata = false
                } else {
                  this.UpdateButton = false
                  this.backButton = false
                  this.showdata = true
                }

              } else if (element.HOD_APPROVAL == 2) {
                this.UpdateButton = true
                this.backButton = true
                this.showdata = false
              }

            }
          })
          this.updateID = data.TRAN_NO;
          this.multitravel = data1[0].travelName;
          this.multitravelName = data.travelNameTran;
          this.angForm.patchValue({
            'name': data.SHORT_NAME,
            'department': data.DEPT_CODE,
            'schemeName': data.SCHEME_CODE,
            'projectTitle': data.PROJECT_NAME,
            'fundAgency': data.AGENCY_CODE,
            'duration': data.PROJECT_PERIOD,
            'proposedAmt': data.TRAN_AMOUNT,
            'travelName': data1[0].TRAVEL_PLAN_NAME,
            'HOD_COMMENT': data1[0].HOD_COMMENT,
            'TABLE_COMMENT': data1[0].TABLE_COMMENT,

          })

          this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data1) => {
            this.selectHead = data;
            data1.forEach(element => {
              if (element.value == 3) {
                this.travelId = element.value
              }
            });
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
            data.SanctionBudgetTran.forEach(element => {

              if (element.ITEM_HEAD_CODE == this.travelId) {

                let finYear
                var sysDate = new Date()
                var year = sysDate.getFullYear();
                var month = new Date().getMonth();
                month > 2 ? finYear = year : finYear = year - 1
                let yr = finYear + 1
                var financeYear = finYear + '-' + yr

                data.budgethead.forEach(element => {
                  if (element.ITEM_HEAD_CODE == 3) {
                    this.angForm.patchValue({
                      'budgetHead': element.BUDGET_HEAD,
                    })
                  }
                })

                if (element.YEAR == financeYear) {
                  // let amount1 = (Number(this.angForm.controls['budgetHead'].value)).toFixed(2)
                  this.angForm.patchValue({
                    // 'budgetHead': element.BUDGET_HEAD,
                    'sanctionamt': element.ITEM_SANC_COST_TOTAL,
                    'receivedamt': element.ITEM_SANC_COST
                  })
                }

              } else {
                this.angForm.patchValue({
                  // 'budgetHead': element.BUDGET_HEAD,
                  'sanctionamt': element.ITEM_SANC_COST_TOTAL,
                  'receivedamt': element.ITEM_SANC_COST
                })
              }

            });

            this._RequestTravelPermissionService.getFormData(data.TRAN_NO).subscribe(request => {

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
          this.imageObject = []
          this.selectedImgArrayDetails = []

          // for (const [key, value] of Object.entries(data.proposalAttachment)) {

          //   let selectedObj = {};
          //   let id = data.proposalAttachment[key].DOC_CODE;
          //   selectedObj[id] = environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH;
          //   this.selectedImagePreview = selectedObj[id];
          //   this.imageObject.push(selectedObj)
          //   this.selectedImgArrayDetails.push(selectedObj);
          // }
        })


      } else {
        this._newProposal.getFormData(data1[0].TRAN_NO).subscribe(data => {

          this.showButtonall = true;

          this.backButton = true;
          if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
            this.UpdateButton = false;

          } else {
            this.UpdateButton = true;
          }

          this.updateID = data.TRAN_NO;
          // this.griddata = data.proposedBudget
          // this.ngfundAgency = data.funAjency.CODE
          this.multitravel = data1[0].travelName;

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
          let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
          this.angForm.patchValue({
            'proposedAmt': amount
          })
          this.imageObject = []
          this.selectedImgArrayDetails = []

          // for (const [key, value] of Object.entries(data.proposalAttachment)) {

          //   let selectedObj = {};
          //   let id = data.proposalAttachment[key].DOC_CODE;
          //   selectedObj[id] = environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH;
          //   this.selectedImagePreview = selectedObj[id];
          //   this.imageObject.push(selectedObj)
          //   this.selectedImgArrayDetails.push(selectedObj);
          // }
        })
      }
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

  backtopending() {
    this.router.navigate(['/proposalpermissions/pendingTravelPermissionApprovalChannel']);
  }
  //   viewClickHandler(TRAN_NO) {



  //     this._newProposal.getFormData(TRAN_NO).subscribe(data => {


  //       this.showButton = false;
  //       this.UpdateButton = false;
  //       this.backButton = false;

  //       this.backButton = true;
  //       if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
  //         this.UpdateButton = false;
  //       } else {
  //         this.UpdateButton = true;
  //       }

  //       this.updateID = data.TRAN_NO;
  //       // this.griddata = data.proposedBudget
  //       // this.ngfundAgency = data.funAjency.CODE
  //       this.angForm.patchValue({
  //         'name': data.SHORT_NAME,
  //         'department': data.DEPT_CODE,
  //         'schemeName': data.SCHEME_CODE,
  //         'projectTitle': data.PROJECT_NAME,
  //         'fundAgency': data.AGENCY_CODE,
  //         'duration': data.PROJECT_PERIOD,
  //         'proposedAmt': data.TRAN_AMOUNT,

  //       })
  //       let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
  //       this.angForm.patchValue({
  //         'proposedAmt': amount
  //       })
  //       this.imageObject = []
  //       this.selectedImgArrayDetails = []
  //     })
  //   }
  back() {
    this.router.navigateByUrl("/proposalpermissions/requestTravelPermission");

  }
  BackChannel() {
    this.router.navigate(['/proposalpermissions/pendingTravelPermissionsApprovalChannel']);
  }
  showapprovebtn: boolean = true;
  showrejectbtn: boolean = true;
  submitHOD(event) {
    event.preventDefault();
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    const dataToSend = {
      TravelData: this.multitravel,
      HOD_APPROVAL: 1,
      HOD_COMMENT: formVal.HOD_COMMENT,
      DEPARTMENT_ALLOCATED_TABLE: this.ngtablename,
      CODE: this.id,
      AGENCY_CODE: this.ngfundAgency
    }

    this._RequestTravelPermissionService.updateDataHod(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Travel Permission Approved Successfully !', 'success');
      this.router.navigate(['/proposalpermissions/pendingTravelPermission']);
      this.formSubmitted = false;
      this.showapprovebtn = false

    },
      error => {

        if (error.error.statusCode == 500) {
          Swal.fire({
            title: 'Success!',
            text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
            // text: "Server connection issue error code 500",
            icon: 'warning',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
          this.router.navigate(['/proposalpermissions/pendingTravelPermission']);

        }
      })

    // this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    // Swal.fire("info", "Work in progress!!", "info");
    //To clear form
    this.resetForm();
    // }

  }

  rejectHOD() {
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    const dataToSend = {
      TravelData: this.multitravel,
      HOD_APPROVAL: 2,
      HOD_COMMENT: formVal.HOD_COMMENT,
      CODE: this.id
    }

    this._RequestTravelPermissionService.updateDataHod(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Travel Permission Rejected Successfully !', 'success');
      this.router.navigate(['/proposalpermissions/pendingTravelPermission']);
      this.formSubmitted = false;
      this.showapprovebtn = false

    },
      error => {

        if (error.error.statusCode == 500) {
          Swal.fire({
            title: '',
            text: "Server connection issue",
            // text: "Server connection issue error code 500",
            icon: 'error',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
        }
      })

    // this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    // Swal.fire("info", "Work in progress!!", "info");
    //To clear form
    this.resetForm();
    // }

  }


  submit1(event) {
    event.preventDefault();
    this.formSubmitted = true;
    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    const dataToSend = {
      TravelData: this.multitravel,
      DEPARTMENT_TABLE_ALLOCATION_STATUS: 1,
      DEPARTMENT_ALLOCATED_TABLE: this.ngtablename,
      DEPT_COMMENT: formVal.DEPT_COMMENT,
      CODE: this.id
    }

    this._RequestTravelPermissionService.updateData1(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Travel Permission Approved Successfully !', 'success');
      this.router.navigate(['/proposalpermissions/pendingTravelPermission']);
      this.formSubmitted = false;
      this.showapprovebtn = false

    },
      error => {

        if (error.error.statusCode == 500) {
          Swal.fire({
            title: '',
            text: "Server connection issue",
            // text: "Server connection issue error code 500",
            icon: 'error',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
        }
        else if (error.error.statusCode == 404) {
          // Swal.fire({
          //  title: '',
          //  text: "Failed to load resource: the server responded with a status of 404 (Not Found)",   
          //  icon: 'error',
          //  confirmButtonColor: '#229954',
          //  confirmButtonText: 'OK'
          // })
        }
        else {
          console.log(error)
        }

      })

    // this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    // Swal.fire("info", "Work in progress!!", "info");
    //To clear form
    this.resetForm();
    // }

  }

  deptreject() {
    this.formSubmitted = true;

    // if (this.angForm.valid) {
    const formVal = this.angForm.value;
    const dataToSend = {
      TravelData: this.multitravel,
      DEPARTMENT_TABLE_ALLOCATION_STATUS: 2,
      DEPARTMENT_ALLOCATED_TABLE: this.ngtablename,
      DEPT_COMMENT: formVal.DEPT_COMMENT,
      CODE: this.id
    }

    this._RequestTravelPermissionService.updateData1(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Travel Permission Rejected Successfully !', 'success');
      this.router.navigate(['/proposalpermissions/pendingTravelPermission']);
      this.formSubmitted = false;
      this.showapprovebtn = false
    },
      error => {

        if (error.error.statusCode == 500) {
          Swal.fire({
            title: '',
            text: "Server connection issue",
            // text: "Server connection issue error code 500",
            icon: 'error',
            confirmButtonColor: '#229954',
            confirmButtonText: 'OK'
          })
        }
        else if (error.error.statusCode == 404) {
          // Swal.fire({
          //  title: '',
          //  text: "Failed to load resource: the server responded with a status of 404 (Not Found)",   
          //  icon: 'error',
          //  confirmButtonColor: '#229954',
          //  confirmButtonText: 'OK'
          // })
        }
        else {
          console.log(error)
        }

      })

    // this.griddata = []
    this.formSubmitted = false;
    this.ngduration = null
    // Swal.fire("info", "Work in progress!!", "info");
    //To clear form
    this.resetForm();
    // }

  }

  datereq: boolean = false
  approve() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    let dataToSend
    if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {
      dataToSend = {
        TRAN_NO: this.temtran_no,
        EMP_CODE: result.EMP_CODE,
        EMP_NAME: result.NAME,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        APPROVED_LAST_PRIORITY: this.ngRoleMaster,
        TRAN_TYPE_CODE: 4,
        Document: this.imageObject,
        CODE: this.id
      }
    } else {
      dataToSend = {
        TRAN_NO: this.temtran_no,
        EMP_CODE: result.EMP_CODE,
        EMP_NAME: result.NAME,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        CODE: this.id
      }
    }




    // const dataToSend = {
    //   TRAN_NO: this.temtran_no,
    //   EMP_CODE: result.EMP_CODE,
    //   Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
    //   EMP_ROLE_NAME: result.employee[0].empRole.NAME,
    //   role: result.employee[0].empRole.CODE,
    //   DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
    //   USER_NAME: result.USERNAME,
    //   CHANN_COMMENT: formVal.CHANN_COMMENT,
    //   CODE: this.tranamecode
    // }
    this.datereq = true
    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._RequestTravelPermissionService.approve(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Travel Permission Approved Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingTravelPermissionsApprovalChannel']);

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
            this.router.navigate(['/proposalpermissions/pendingTravelPermissionsApprovalChannel']);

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
    let dataToSend
    if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == 9) {
      dataToSend = {
        TRAN_NO: this.temtran_no,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        APPROVED_LAST_PRIORITY: this.ngRoleMaster,
        TRAN_TYPE_CODE: 4,
        Document: this.imageObject,
        CODE: this.id
      }
    } else {
      dataToSend = {
        TRAN_NO: this.temtran_no,
        EMP_CODE: result.EMP_CODE,
        Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
        EMP_ROLE_NAME: result.employee[0].empRole.NAME,
        role: result.employee[0].empRole.CODE,
        DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
        USER_NAME: result.USERNAME,
        CHANN_COMMENT: formVal.CHANN_COMMENT,
        CODE: this.id
      }
    }
    if (dataToSend.DATE == '' || dataToSend.DATE == 'Invalid date' || dataToSend.DATE == undefined || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Fill Date', 'warning');
    } else {
      this._RequestTravelPermissionService.reject(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Travel Permission Rejected Successfully !', 'success');
        this.router.navigate(['/proposalpermissions/pendingTravelPermissionsApprovalChannel']);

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

  onValueChange(value: Date): void {
    let data = value;
    var year = data.getFullYear();
    var month = new Date(data).getMonth();
    var day = new Date(data).getDate();
    var exe_day = month + 3
    var nextDate = new Date(year, exe_day, day);
    this.maxDate = new Date(nextDate);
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

  urlMap4: SafeResourceUrl
  urlMap7: SafeResourceUrl
  // viewImagePreview1(ele, id) {

  //   for (const [key, value] of Object.entries(this.selectedImgArrayDetails)) {
  //     let jsonObj = value;
  //     Object.keys(jsonObj).forEach(key => {

  //       if (id == key) {
  //         this.isImgPreview = true
  //         this.selectedImagePreview = jsonObj[key];
  //         this.urlMap4 = this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedImagePreview);
  //         throw 'Break';
  //       }
  //       else {
  //         this.isImgPreview = false
  //         this.selectedImagePreview = ''
  //       }
  //     });
  //   }
  // }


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

  submittable(event) {
    const formVal = this.angForm.value;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const dataToSend = {
      TravelData: this.multitravel,
      CHANNEL_APPROVAL_ALLOCATION: 1,
      TABLE_COMMENT: formVal.TABLE_COMMENT,
      TABLE_NAME: result.NAME,
      Document: this.imageObject,
      TRAN_NO: this.updateID,
      CODE: this.id,
      STATUS_CODE: 0
    }

    this._RequestTravelPermissionService.updateDatatable(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Travel Permission Approved Successfully !', 'success');
      this.router.navigate(['/proposalpermissions/pendingTravelPermission']);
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
        }
        else if (error.error.statusCode == 404) {
          // Swal.fire({
          //  title: '',
          //  text: "Failed to load resource: the server responded with a status of 404 (Not Found)",   
          //  icon: 'error',
          //  confirmButtonColor: '#229954',
          //  confirmButtonText: 'OK'
          // })
        }
        else {
          console.log(error)
        }

      })
    this.formSubmitted = false;
    this.ngduration = null
    this.resetForm();


  }
  rejecttable() {
    const formVal = this.angForm.value;
    const dataToSend = {
      TravelData: this.multitravel,
      CHANNEL_APPROVAL_ALLOCATION: 2,
      TABLE_COMMENT: formVal.TABLE_COMMENT,
      Document: this.imageObject,
      TRAN_NO: this.updateID,
      CODE: this.id,
      STATUS_CODE: 2

    }

    this._RequestTravelPermissionService.updateDatatable(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Travel Permission Rejected Successfully !', 'success');
      this.router.navigate(['/proposalpermissions/pendingTravelPermission']);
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
          // Swal.fire({
          //  title: '',
          //  text: "Failed to load resource: the server responded with a status of 404 (Not Found)",   
          //  icon: 'error',
          //  confirmButtonColor: '#229954',
          //  confirmButtonText: 'OK'
          // })
        }
        else {
          console.log(error)
        }

      })
    this.formSubmitted = false;
    this.ngduration = null
    this.resetForm();
  }
  viewImagePreviewdata1(ele, CODE) {
    this.urlMap7 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

  showHideBudget: boolean = false
  viewImagePreviewdatanew() {
    if (this.showHideBudget == true) {
      this.showHideBudget = false
    } else {
      this.showHideBudget = true
    }
  }

}
