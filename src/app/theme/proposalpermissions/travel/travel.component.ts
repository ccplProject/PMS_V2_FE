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
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { checkProjectYearLock, calculateCarryForward } from 'src/app/shared/project-lock.util';


import { withFileToken } from 'src/app/shared/file-url';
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
  startdate: null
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
  // Method to insert data into database through NestJS
  submit(event) {
    debugger;
    event.preventDefault();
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
      this._RequestTravelPermissionService.postData(dataToSend).subscribe({
        next: (data1) => {
          Swal.fire('Success!', 'Data Added Successfully!', 'success');
          this.router.navigateByUrl('/proposalpermissions/pendingTravelPermission');
          this.formSubmitted = false;
          this.resetForm();
        },
        error: (error) => {
          console.error('Error occurred:', error);

          if (error.status === 500) {
            Swal.fire('Success!', 'Data Added Successfully!', 'success');
            this.router.navigateByUrl('/proposalpermissions/pendingTravelPermission');
          } else if (error.status === 0) {
            Swal.fire('Error!', 'Server is unreachable. Please check your network or backend service.', 'error');
          } else {
            Swal.fire('Error!', `Something went wrong: ${error.message}`, 'error');
          }

          this.formSubmitted = false;
        },
      });
    } else {
      Swal.fire('Warning', 'Please Fill Travel Details', 'warning');
    }
  }


  update($event) {
    let data1: any = localStorage.getItem('user');
    let result = JSON.parse(data1);
    let data = this.angForm.value;
    data['TRAN_NO'] = this.id
    data['TravelData'] = this.multitravel
    data['USER_NAME'] = result.USERNAME
    data['EMP_CODE'] = result.EMP_CODE
    this._newProposal.updateData(data).subscribe(() => {
      this.router.navigateByUrl("/proposalpermissions/pendingTravelPermission");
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

  AddDatatravel() {
    const formVal = this.angForm.value;
    let date
    let date1
    let amount = (Number(this.angForm.controls['APPROX_EXPENDITURE'].value)).toFixed(2)
    var object = {
      TRAVEL_FROM: formVal.TRAVEL_FROM,
      TRAVEL_TO: formVal.TRAVEL_TO,
      TRAVEL_MODE_ID: formVal.TRAVEL_MODE_ID,
      TRAVEL_MODE_NAME: formVal.TRAVEL_MODE_ID,
      APPROX_EXPENDITURE: amount,
      TRAVEL_START_DATE: (formVal.TRAVEL_START_DATE == '' || formVal.TRAVEL_START_DATE == 'Invalid date' || formVal.TRAVEL_START_DATE == undefined) ? date = '' : date = moment(formVal.TRAVEL_START_DATE).format('DD/MM/YYYY'),
      TRAVEL_END_DATE: (formVal.TRAVEL_END_DATE == '' || formVal.TRAVEL_END_DATE == 'Invalid date' || formVal.TRAVEL_END_DATE == undefined) ? date1 = '' : date1 = moment(formVal.TRAVEL_END_DATE).format('DD/MM/YYYY'),
      COMMENT: formVal.COMMENT,
      Document: this.imageObject1
    };

    console.log("Object ", object)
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
    } else {
      const usableBal = Number(this.angForm.controls['UsableBalance']?.value || this.angForm.controls['ReceivedAmount']?.value || this.angForm.controls['SanctionedAmount']?.value || 0);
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
      if (formVal.TRAVEL_START_DATE == "" || formVal.TRAVEL_START_DATE == null || formVal.TRAVEL_START_DATE == undefined) {
        Swal.fire("Warning!", "Please Insert Mandatory Record for Start Date", "info");
        return;
      }
      if (formVal.TRAVEL_END_DATE == "" || formVal.TRAVEL_END_DATE == null || formVal.TRAVEL_END_DATE == undefined) {
        Swal.fire("Warning!", "Please Insert Mandatory Record for End Date", "info");
        return;
      }
      this.multitravel.push(object);
      this.resettravel();
    }

  }

  edittravel(id) {
    this.nomineeIndex = id;
    this.nomineeID = this.multitravel[id].id;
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
      Document: this.imageObject1,
      id: this.nomineeID
    }
    const usableBal = Number(this.angForm.controls['UsableBalance']?.value || this.angForm.controls['ReceivedAmount']?.value || this.angForm.controls['SanctionedAmount']?.value || 0);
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
    debugger
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
      if (checkProjectYearLock(data)) {
        this.router.navigateByUrl('/proposalpermissions/requestTravelPermission');
        return;
      }
      this.proposalData = data;
      console.log("data in edit", data)
      this.showButton = true;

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
      })
      this._SelectHeadDropdown.getselectHeadList().pipe(first()).subscribe((data1) => {
        this.selectHead = data;
        data1.forEach(element => {
          if (element.value == 3) {
            this.travelId = element.value
          }
        });
        data.budgethead.forEach(element => {
          if (element.ITEM_HEAD_CODE == 3) {
            this.angForm.patchValue({
              'budgetHead': element.BUDGET_HEAD,
            })
          }
        })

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

            if (element.YEAR == financeYear) {
              let amount1 = (Number(this.angForm.controls['budgetHead'].value)).toFixed(2)
              this.angForm.patchValue({

                'sanctionamt': element.ITEM_SANC_COST_TOTAL,
                'receivedamt': element.ITEM_SANC_COST
              })
            }


          } else {
            this.angForm.patchValue({

              'sanctionamt': element.ITEM_SANC_COST_TOTAL,
              'receivedamt': element.ITEM_SANC_COST
            })
          }

        });

        this._RequestTravelPermissionService.getFormData(TRAN_NO).subscribe(request => {
          if (request?.length != 0) {
            let result1 = 0
            request.forEach(element => {
              this._RequestTravelPermissionService.getFormData1(Number(element.TRAVEL_NAME_CODE)).subscribe(result => {
                if (result.length != 0) {
                  console.log("if part")
                  // request.forEach(ele => {
                  if (result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])) {
                    let id = result.find(data => data['TRAVEL_PERMISSION_ID'] == element['TRAVEL_NAME_CODE'])
                    result1 = Number(id.ACTUAL_EXPENDITURE) + result1
                    this.tempres = result1
                  } else {
                    result1 = Number(element.APPROX_EXPENDITURE) + result1
                    this.tempres = result1
                  }
                  // })
                  // let sanction = Number(this.angForm.controls['sanctionamt'].value)
                  // let received = Number(this.angForm.controls['receivedamt'].value)

                  let sanction = Number(this.angForm.controls['expenditure'].value)
                  let received = Number(this.angForm.controls['receivedamt'].value)
                  const cf = calculateCarryForward(data.SanctionBudgetTran, request, this.travelId);
                  this.carryForwardAmount = cf.carryForwardAmount;
                  let effectiveReceived = received;
                  if (this.carryForwardAmount > 0 && cf.year2Sanction > 0) {
                    effectiveReceived = cf.totalAvailableYear2;
                  }
                  this.tempusebal = effectiveReceived - sanction

                  this.angForm.patchValue({
                    'expenditure': this.tempres,
                    'usablebalance': this.tempusebal
                  })
                } else {
                  console.log("else part1")
                  result1 = Number(element.APPROX_EXPENDITURE) + result1
                  this.tempres = result1
                  this.angForm.patchValue({
                    'expenditure': this.tempres
                  })
                  let sanction = Number(this.angForm.controls['expenditure'].value)
                  let received = Number(this.angForm.controls['receivedamt'].value)
                  const cf = calculateCarryForward(data.SanctionBudgetTran, request, this.travelId);
                  this.carryForwardAmount = cf.carryForwardAmount;
                  let effectiveReceived = received;
                  if (this.carryForwardAmount > 0 && cf.year2Sanction > 0) {
                    effectiveReceived = cf.totalAvailableYear2;
                  }
                  this.tempusebal = effectiveReceived - sanction
                  this.angForm.patchValue({
                    'usablebalance': this.tempusebal
                  })
                }
              })
            })
          } else {
            console.log("else part2")
            const cf = calculateCarryForward(data.SanctionBudgetTran, [], this.travelId);
            this.carryForwardAmount = cf.carryForwardAmount;
            let temp = Number(this.angForm.controls['receivedamt'].value || 0);
            if (this.carryForwardAmount > 0 && cf.year2Sanction > 0) {
              temp = cf.totalAvailableYear2;
            }
            this.angForm.patchValue({
              'expenditure': '0.00',
              'usablebalance': temp
            })
          }


          // if (request?.length != 0) {
          //   let result = 0
          //   request.forEach(element => {
          //     result = Number(element.APPROX_EXPENDITURE) + result
          //     this.tempres = result
          //   });
          //   let sanction = Number(this.angForm.controls['sanctionamt'].value)
          //   let received = Number(this.angForm.controls['receivedamt'].value)
          //   this.tempusebal = received - this.tempres
          //   this.angForm.patchValue({
          //     'expenditure': this.tempres,
          //     'usablebalance': this.tempusebal
          //   })
          //   this.temexp
          //   this.tempusebal
          // } else {
          //   let temp = this.angForm.controls['receivedamt'].value
          //   this.angForm.patchValue({
          //     'expenditure': '0.00',
          //     'usablebalance': temp
          //   })
          // }

        })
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

  onValueChange(value: Date): void {
    let data = value;
    var year = data.getFullYear();
    var month = new Date(data).getMonth();
    var day = new Date(data).getDate();
    var exe_day = month + 12
    var nextDate = new Date(year, exe_day, day);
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
