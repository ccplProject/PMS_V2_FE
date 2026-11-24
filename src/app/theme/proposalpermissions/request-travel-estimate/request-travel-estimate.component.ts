import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { RequestTravelEstimateService } from './request-travel-estimate.service'
import { ActivatedRoute } from '@angular/router';
import { NgSelectConfig } from '@ng-select/ng-select';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';

// For fetching values from backend
interface REQTRAVELESTIMATE{
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  proposedAmt: string;
  BudgetHead:string;
  SanctionedAmount:string;
  ReceivedAmount:string;
  ExpenditureDone:string;
  UsableBalance:string;
  startTravelPlan:string;
  EndTravelPlan:string;
  Local:string;
  ApproxExp:string;
  StartDate:string;
  EndDate:string;
  Comment:string;
  attachletter:string;
  startTravelPlanactual:string;
  EndTravelPlanactual:string;
  Localactual:string;
  expenditureactual:string;
  StartDateactual:string;
  EndDateactual:string;
  Commentactual:string;
  attachbill:string;
  EComment:string;

}
@Component({
  selector: 'app-request-travel-estimate',
  templateUrl: './request-travel-estimate.component.html',
  styleUrls: ['./request-travel-estimate.component.scss']
})
export class RequestTravelEstimateComponent implements OnInit {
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
    nomineeIndex: number;
    multiNominee = [];
    multitravel = [];
  
    showbtn: boolean = true;
    updateshowbtn: boolean = false;
    nomineeTrue: boolean;
    editbutton: boolean;
    nomineeID: any;
// for date control
maxDate: Date;
minDate: Date;
bsValue
disabledate
// variable for date
datemax: string;
  // isCarform
  isCarform: boolean = false; // hidden by default
  showImage: boolean;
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
 selectedmodeb
 modeoftravel = [
  { id: 1, name: "Local" },
  { id: 2, name: "Bus" },
  { id: 3, name: "Car(Owned)" },
  { id: 4, name: "Car(Hired)" },
  { id: 5, name: "Train" },
  { id: 6, name: "Air" },
];
  constructor(
    private http: HttpClient,
    private config: NgSelectConfig,
    private _RequestTravelEstimateService: RequestTravelEstimateService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    // for dropdown
    public _duration: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService
  ) { 
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
  }
  ngOnInit(): void {
    this.createForm();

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

  }

  getcode(event) {
    this._SelectSubHeadDropdown.getselectSubHeadList(event.value).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
    });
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
      BudgetHead:[""],
      SanctionedAmount:[""],
      ReceivedAmount:[""],
      ExpenditureDone:[""],
      UsableBalance:[""],
      startTravelPlan:[""],
      EndTravelPlan:[""],
      Local:new UntypedFormControl('Local'),
      ApproxExp:[""],
      StartDate:[""],
      EndDate:[""],
      Comment:[""],
      attachletter:[""],
      startTravelPlanactual:[""],
      EndTravelPlanactual:[""],
      Localactual:new UntypedFormControl('Local'),
      expenditureactual:[""],
      StartDateactual:[""],
      EndDateactual:[""],
      Commentactual:[""],
      attachbill:[""],
      EComment:[""],
      TravelPurpose:[""],
    });
  }
  counter(i: number) {
    return new Array(i);
  }
  // Method to insert data into database through NestJS
  submit(event) {
    //
    event.preventDefault();
    this.formSubmitted = true;

    if (this.angForm.valid) {
       const formVal = this.angForm.value;
      const dataToSend = {
        name: formVal.name,
        department: formVal.department,
        schemeName: formVal.schemeName,
        projectTitle: formVal.projectTitle,
        fundAgency: formVal.fundAgency,
        duration: formVal.duration,
        proposedAmt: formVal.proposedAmt,
        BudgetHead:formVal.BudgetHead,
        SanctionedAmount:formVal.SanctionedAmount,
        ReceivedAmount:formVal.ReceivedAmount,
        ExpenditureDone:formVal.ExpenditureDone,
        UsableBalance:formVal.UsableBalance,
        startTravelPlan:formVal.startTravelPlan,
        EndTravelPlan:formVal.EndTravelPlan,
        Local:formVal.Local,
        ApproxExp:formVal.ApproxExp,
        StartDate:formVal.StartDate,
        EndDate:formVal.EndDate,
        Comment:formVal.Comment,
        attachletter:formVal.attachletter,
        startTravelPlanactual:formVal.startTravelPlanactual,
        EndTravelPlanactual:formVal.EndTravelPlanactual,
        Localactual:formVal.Localactual,
        expenditureactual:formVal.expenditureactual,
        StartDateactual:formVal.StartDateactual,
        EndDateactual:formVal.EndDateactual,
        Commentactual:formVal.Commentactual,
        attachbill:formVal.attachbill,
        EComment:formVal.EComment,
        TravelPurpose:formVal.TravelPurpose,

      }
       this._RequestTravelEstimateService.postData(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Data Added Successfully !', 'success');
        this.formSubmitted = false;

      });
    }
    error => {
      //  //
      if (error.error.statusCode == 500) {
        Swal.fire({
          title: '',
          text: "Server connection issue error code 500",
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

    }
    //To clear form
    this.resetForm();
    this.ngduration =null
  }
  //Method for append data into fields
  editClickHandler(id) {
    // //
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._RequestTravelEstimateService.getFormData(id).subscribe(data => {
      this.updateID = data.id;
      this.angForm.setValue({
        name: data.name,
        department: data.department,
        schemeName: data.schemeName,
        projectTitle: data.projectTitle,
        fundAgency: data.fundAgency,
        duration: data.duration,
        proposedAmt: data.proposedAmt,
        BudgetHead:data.BudgetHead,
        SanctionedAmount:data.SanctionedAmount,
        ReceivedAmount:data.ReceivedAmount,
        ExpenditureDone:data.ExpenditureDone,
        UsableBalance:data.UsableBalance,
        startTravelPlan:data.startTravelPlan,
        EndTravelPlan:data.EndTravelPlan,
        Local:data.Local,
        ApproxExp:data.ApproxExp,
        StartDate:data.StartDate,
        EndDate:data.EndDate,
        Comment:data.Comment,
        attachletter:data.attachletter,
        startTravelPlanactual:data.startTravelPlanactual,
        EndTravelPlanactual:data.EndTravelPlanactual,
        Localactual:data.Localactual,
        expenditureactual:data.expenditureactual,
        StartDateactual:data.StartDateactual,
        EndDateactual:data.EndDateactual,
        Commentactual:data.Commentactual,
        attachbill:data.attachbill,
        EComment:data.EComment,
        TravelPurpose:data.TravelPurpose,
      })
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
    this._RequestTravelEstimateService.updateData(data).subscribe(() => {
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
        this._RequestTravelEstimateService.deleteData(id).subscribe(data1 => {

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
  
  AddDatatravel() {
    const formVal = this.angForm.value;
    var object = {
      startTravelPlan:formVal.startTravelPlan,
      EndTravelPlan:formVal.EndTravelPlan,
      Local:formVal.Local,
      ApproxExp:formVal.ApproxExp,
      // StartDate:formVal.StartDate,
      // EndDate:formVal.EndDate,
      // Comment:formVal.Comment,
      // attachletter:formVal.attachletter,
    };

    // this.multitravel.push(object);
    if (formVal.startTravelPlan == "" || formVal.startTravelPlan == null) {
      Swal.fire("Warning!","Please Insert Mandatory Record for Start Travel Plan", "info");
    }
    else if (formVal.EndTravelPlan == "" || formVal.EndTravelPlan == null) {
      Swal.fire("Warning!","Please Insert Mandatory Record for End Travel Plan", "info");
    }
    else if (formVal.Local == "" || formVal.Local == null) {
      Swal.fire("Warning!","Please Insert Mandatory Record for Mode of Travelling", "info");
    }
    else if (formVal.ApproxExp == "" || formVal.ApproxExp == null) {
      Swal.fire("Warning!","Please Insert Mandatory Record for  Approx Expenditure", "info");
    }
    else{
      this.multitravel.push(object);
    }
     this.resettravel();
}
edittravel(id) {
   this.nomineeIndex = id;
  this.nomineeID = this.multitravel[id].id;
  this.nomineeTrue = true;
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
  let index = this.nomineeIndex;
  this.showbtn = false;
  this.updateshowbtn = true;
  const formVal = this.angForm.value;
  var object = {
    startTravelPlan:formVal.startTravelPlan,
    EndTravelPlan:formVal.EndTravelPlan,
    Local:formVal.Local,
    ApproxExp:formVal.ApproxExp,
    // StartDate:formVal.StartDate,
    // EndDate:formVal.EndDate,
    // Comment:formVal.Comment,
    // attachletter:formVal.attachletter,
    id: this.nomineeID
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
  this.angForm.controls['startTravelPlan'].reset();
  this.angForm.controls['EndTravelPlan'].reset();
  this.angForm.controls['Local'].reset();
  this.angForm.controls['ApproxExp'].reset();
  // this.angForm.controls['StartDate'].reset();
  // this.angForm.controls['EndDate'].reset();
  // this.angForm.controls['Comment'].reset();
  // this.angForm.controls['attachletter'].reset();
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
    this.ngduration =null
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
    this.child.resetForm();
  }
  ngAfterViewInit(): void {
    // this.myInputField.nativeElement.focus();
  }
  reset(){
    Swal.fire("info","Work in progress!!","info");
  }
    // program to get the file icon preview
    url1: any
    showPdf: boolean = false
    showExcel: boolean = false
    showWord: boolean = false
    showOther: boolean = false
    synopsis: any
    onSelectFile(event) {
      //
      let value = event.target.files[0].name
      let value1 = event.target.files[0].id
      let fileName, fileExtension;
      fileName = value;
      fileExtension = fileName.replace(/^.*\./, '');
       // if (event.target == 'input#uploadSynopsis.form-control.ng-touched.ng-dirty.ng-valid') {
        if (fileExtension == 'pdf') {
          this.showPdf = true
          this.showImage = false
          this.showExcel = false
          this.showWord = false
          this.showOther = false
        } else if (fileExtension == 'jpg' || fileExtension == 'jpeg' || fileExtension == 'png') {
          this.showPdf = false
          this.showExcel = false
          this.showImage = true
          this.showWord = false
          this.showOther = false
          var reader = new FileReader();
  
          reader.readAsDataURL(event.target.files[0]); // read file as data url
  
          reader.onload = (event) => { // called once readAsDataURL is completed
            this.url1 = event.target.result;
          }
        } else if (fileExtension == 'xlsx' || fileExtension == 'CSV') {
          this.showPdf = false
          this.showImage = false
          this.showExcel = true
          this.showWord = false
          this.showOther = false
        } else if (fileExtension == 'docx') {
          this.showPdf = false
          this.showImage = false
          this.showExcel = false
          this.showWord = true
          this.showOther = false
        } else if (fileExtension == 'txt') {
          this.showPdf = false
          this.showImage = false
          this.showExcel = false
          this.showWord = false
          this.showOther = true
        } else {
          this.showPdf = false
          this.showImage = false
          this.showExcel = false
          this.showWord = false
          this.showOther = false
        }
      // }else if(event.target == 'consentletter'){
      //   if (fileExtension == 'pdf') {
      //     this.showPdf = true
      //     this.showImage = false
      //     this.showExcel = false
      //     this.showWord = false
      //     this.showOther = false
      //   } else if (fileExtension == 'jpg' || fileExtension == 'jpeg' || fileExtension == 'png') {
      //     this.showPdf = false
      //     this.showExcel = false
      //     this.showImage = true
      //     this.showWord = false
      //     this.showOther = false
      //     var reader = new FileReader();
  
      //     reader.readAsDataURL(event.target.files[0]); // read file as data url
  
      //     reader.onload = (event) => { // called once readAsDataURL is completed
      //       this.url1 = event.target.result;
      //     }
      //   } else if (fileExtension == 'xlsx' || fileExtension == 'CSV') {
      //     this.showPdf = false
      //     this.showImage = false
      //     this.showExcel = true
      //     this.showWord = false
      //     this.showOther = false
      //   } else if (fileExtension == 'docx') {
      //     this.showPdf = false
      //     this.showImage = false
      //     this.showExcel = false
      //     this.showWord = true
      //     this.showOther = false
      //   } else if (fileExtension == 'txt') {
      //     this.showPdf = false
      //     this.showImage = false
      //     this.showExcel = false
      //     this.showWord = false
      //     this.showOther = true
      //   } else {
      //     this.showPdf = false
      //     this.showImage = false
      //     this.showExcel = false
      //     this.showWord = false
      //     this.showOther = false
      //   }
      // }
    }
    
    iconList = [
      { type: "xlsx", icon: "fa fa-file-excel-o" },
      { type: "pdf", icon: "fa fa-file-pdf-o" },
      { type: "jpg", icon: "fa fa-file-image-o" },
    ];
    selectedDuration
    getDuration(event) {
      if(this.angForm.controls["department"]!= null){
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
}
