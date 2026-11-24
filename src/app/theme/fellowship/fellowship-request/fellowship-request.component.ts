import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
import { NgSelectConfig } from "@ng-select/ng-select";
// Used to Call API
import { HttpClient } from '@angular/common/http';
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { FellowshipRequestService } from './fellowship-request.service'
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
interface fellowship {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  BudgetHead: string;
  SanctionedAmount: string;
  ReceivedAmount: string;
  ExpenditureDone: string;
  UsableBalance: string;
  fname: string;
  joiningdate: string;
  Appdate: string;
  Mfellowship: string;
  Mfellowshipa: string;
  Mfellowshipb: string;
  Mfellowshipc: string;


}

@Component({
  selector: 'app-fellowship-request',
  templateUrl: './fellowship-request.component.html',
  styleUrls: ['./fellowship-request.component.scss']
})
export class FellowshipRequestComponent implements OnInit {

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

  showapprovebtn:boolean = true
  showrejectbtn:boolean = true
  //variable to get Id to update
  updateID: number = 0;
  maxDate: Date;
  minDate: Date;
  bsValue
  disabledate
  // variable for date
  datemax: string;
  //nominee, joint ac and attorney variables
  nomineeID: number;
  nomineeIndex: number;
  multiNominee = [];
  multitravel = [];
  selectaddbtn
  nomineeShowButton: boolean = true;
  nomineeUpdateShow: boolean = false;
  nomineeTrue: boolean;
  editbutton: boolean;
  date;
  selectedDuration: number;
  selectdurationno = [
    { id: 1, name: "1" },
    { id: 2, name: "2" },
    { id: 3, name: "3" },
    { id: 4, name: "4" },
    { id: 5, name: "5" },

  ];
 
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  isShowntable: boolean = true; // show by default
  isShownform: boolean = false; // hidden by default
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
  constructor(
    private http: HttpClient,
    private _FellowshipRequestServiceService: FellowshipRequestService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    private config: NgSelectConfig,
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
   
    this.isShowntable = false;
    this.isShownform = true;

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
      StartDate: [""],
      Enddate: [""],
      fellowship: [""],
      Allowance: [""],
      estimatedCost: [""],
      proposedAmt: [""],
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
    });
  }
  counter(i: number) {
    return new Array(i);
  }
  // Method to insert data into database through NestJS
  submit(event) {
    this.formSubmitted = true;

    const formVal = this.angForm.value;
    const dataToSend = {
      name: formVal.name,
      department: formVal.department,
      schemeName: formVal.schemeName,
      projectTitle: formVal.projectTitle,
      fundAgency: formVal.fundAgency,
      duration: formVal.duration,
      proposedAmt: formVal.proposedAmt,
      BudgetHead: formVal.BudgetHead,
      SanctionedAmount: formVal.SanctionedAmount,
      ReceivedAmount: formVal.ReceivedAmount,
      ExpenditureDone: formVal.ExpenditureDone,
      UsableBalance: formVal.UsableBalance,
      fname: formVal.fname,
      joiningdate: formVal.joiningdate,
      Appdate: formVal.Appdate,
      Mfellowship: formVal.Mfellowship,
      Mfellowshipa: formVal.Mfellowshipa,
      Mfellowshipb: formVal.Mfellowshipb,
      Mfellowshipc: formVal.Mfellowshipc,
      TravelPurpose: formVal.TravelPurpose,
      NomineeData: this.multiNominee,
    }
    Swal.fire('Success!', 'Success !', 'success');
    this._FellowshipRequestServiceService.postData(dataToSend).subscribe(data1 => {
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.formSubmitted = false;

    });
    error => {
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
    this.ngduration = null
  }
  //Method for append data into fields
  editClickHandler(id) {
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._FellowshipRequestServiceService.getFormData(id).subscribe(data => {
      this.updateID = data.id;
      this.angForm.setValue({
        name: data.name,
        department: data.department,
        schemeName: data.schemeName,
        projectTitle: data.projectTitle,
        fundAgency: data.fundAgency,
        duration: data.duration,
        BudgetHead: data.BudgetHead,
        SanctionedAmount: data.SanctionedAmount,
        ReceivedAmount: data.ReceivedAmount,
        ExpenditureDone: data.ExpenditureDone,
        UsableBalance: data.UsableBalance,
        fname: data.fname,
        joiningdate: data.joiningdate,
        Appdate: data.Appdate,
        Mfellowship: data.Mfellowship,
        Mfellowshipa: data.Mfellowshipa,
        Mfellowshipb: data.Mfellowshipb,
        Mfellowshipc: data.Mfellowshipc,
      })
    })
  }
  addNewData() {
    this.showButton = true;
    this.updateShow = false;
    this.newbtnShow = false;
    this.resetForm();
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
        this._FellowshipRequestServiceService.deleteData(id).subscribe(data1 => {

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
    const formVal = this.angForm.value;
    var object = {
      StartDate: formVal.StartDate,
      Enddate: formVal.Enddate,
      fellowship: formVal.fellowship,
      Allowance: formVal.Allowance,

    };

   
    this.multiNominee.push(object);
    this.resetNominee();
  }

  editNominee(id) {
    this.nomineeIndex = id;
    this.nomineeID = this.multiNominee[id].id;
    this.nomineeTrue = true;
    this.nomineeShowButton = false;
    this.nomineeUpdateShow = true;
    this.editbutton = true;
    this.angForm.patchValue({
      StartDate: this.multiNominee[id].StartDate,
      Enddate: this.multiNominee[id].Enddate,
      fellowship: this.multiNominee[id].fellowship,
      Allowance: this.multiNominee[id].Allowance,

    });
  }
  updateData() {
    let index = this.nomineeIndex;
    this.nomineeShowButton = false;
    this.nomineeUpdateShow = true;
    const formVal = this.angForm.value;
    var object = {
      StartDate: formVal.StartDate,
      Enddate: formVal.Enddate,
      fellowship: formVal.fellowship,
      Allowance: formVal.Allowance,

      id: this.nomineeID,
    };
    this.multiNominee[index] = object;
    this.resetNominee();
  }

  delNominee(id) {
    this.multiNominee.splice(id, 1);
  }

  resetNominee() {
    this.angForm.controls["StartDate"].reset();
    this.angForm.controls["Enddate"].reset();
    this.angForm.controls["fellowship"].reset();
    this.angForm.controls["Allowance"].reset();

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
    this.ngduration = null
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
  }
  approve() {
    Swal.fire("info", "Work in progress!!", "info");
  }
  reject() {
    Swal.fire("info", "Work in progress!!", "info");
  }
  
  getDuration(event) {
    if(this.angForm.controls["department"]!= null){
      this.formSubmitted = false;
    }

    this.selectedDuration = event.$ngOptionLabel
  }
}
