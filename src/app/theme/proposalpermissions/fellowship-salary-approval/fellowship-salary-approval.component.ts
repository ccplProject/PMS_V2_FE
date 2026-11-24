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
import { FellowshipSalaryApprovalService } from './fellowship-salary-approval.service'
import { ActivatedRoute } from '@angular/router';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
// For fetching values from backend
interface ENDORSENTRANSFER {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  proposedAmt: string;
  // uploadSynopsis: string;
  // consentletter: string;
  // endorsementletter: string;
  // forwardingletter: string;
  // UploadEndorsementLetter: string;
}
@Component({
  selector: 'app-fellowship-salary-approval',
  templateUrl: './fellowship-salary-approval.component.html',
  styleUrls: ['./fellowship-salary-approval.component.scss']
})
export class FellowshipSalaryApprovalComponent implements OnInit {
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
// for date control
maxDate: Date;
minDate: Date;
bsValue
disabledate
// variable for date
datemax: string;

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
  constructor(
    private http: HttpClient,
    private _FellowshipSalaryApprovalService: FellowshipSalaryApprovalService,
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
      duration: ["", [Validators.pattern, Validators.required]],
      proposedAmt: ["", [Validators.pattern, Validators.required]],
      fname: [""],
      joiningdate: [""],
      Appdate: [""],
      fellowshipa:[""],
      Mfellowship: [""],
      Mfellowshipa: [""],
      Mfellowshipb:[""],
      Mfellowshipc:[""],
      EComment:[""],
      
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
        // uploadSynopsis: formVal.uploadSynopsis,
        // consentletter: formVal.consentletter,
        // endorsementletter: formVal.endorsementletter,
        // forwardingletter: formVal.forwardingletter,
        // UploadEndorsementLetter: formVal.UploadEndorsementLetter,

      }
       this._FellowshipSalaryApprovalService.postData(dataToSend).subscribe(data1 => {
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
    this._FellowshipSalaryApprovalService.getFormData(id).subscribe(data => {
      this.updateID = data.id;
      this.angForm.setValue({
        name: data.name,
        department: data.department,
        schemeName: data.schemeName,
        projectTitle: data.projectTitle,
        fundAgency: data.fundAgency,
        duration: data.duration,
        proposedAmt: data.proposedAmt,
        // uploadSynopsis: data.uploadSynopsis,
        // consentletter: data.consentletter,
        // endorsementletter: data.endorsementletter,
        // forwardingletter: data.forwardingletter,
        // UploadEndorsementLetter: data.UploadEndorsementLetter,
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
    this._FellowshipSalaryApprovalService.updateData(data).subscribe(() => {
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
        this._FellowshipSalaryApprovalService.deleteData(id).subscribe(data1 => {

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
  resetForm() {
    this.createForm();
    this.formSubmitted = false;
    // this.selectedDuration=null;
    this.showPdf = false
    this.showImage = false
    this.showExcel = false
    this.showWord = false
    this.showOther = false
    this.child.resetForm();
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
    this.ngduration =null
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
  
}
