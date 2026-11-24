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
import { ApprovedItemPurchasePermissionService } from './approved-item-purchase-permission.service'
import { ActivatedRoute } from '@angular/router';
import { NgSelectConfig } from '@ng-select/ng-select';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';

// For fetching values from backend
interface APPROVEITEMPURCHASE {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  proposedAmt: string;
  travelpurpose: string;
  BudgetHead: string;
  SanctionedAmount: string;
  ReceivedAmount: string;
  ExpenditureDone: string;
  UsableBalance: string;
  selectType: string;
  selectHead: string;
  selectSubHead: string;
  equimentQty: string;
  estimatedCost: string;
  purchaseQty: string;
  actualcost: string;
  attachbill: string;
  EComment: string;

}
@Component({
  selector: 'app-approved-item-purchase-permission',
  templateUrl: './approved-item-purchase-permission.component.html',
  styleUrls: ['./approved-item-purchase-permission.component.scss']
})
export class ApprovedItemPurchasePermissionComponent implements OnInit {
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


  //grid, joint ac and attorney variables
  gridID: number;
  gridIndex: number;
  multigrid = [];
  multitravel = [];

  showbtn: boolean = true;
  updateshowbtn: boolean = false;
  gridTrue: boolean;
  editbutton: boolean;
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
  obj: any;
  constructor(
    private http: HttpClient,
    private config: NgSelectConfig,
    private _ApprovedItemPurchasePermissionService: ApprovedItemPurchasePermissionService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public _DurationDropdown: DurationDropdownService,
    public _SelectHeadDropdown: SelectHeadDropdownService,
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
  ) {
    this.maxDate = new Date();
    this.minDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());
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
    // this._SelectSubHeadDropdown.getselectSubHeadList(code).pipe(first()).subscribe((data) => {
    //   this.selectSubHead = data;
    // });
  };
  getcode(event) {
    // //

    this._SelectSubHeadDropdown.getselectSubHeadList(event.value).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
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
    // this.isShowntable = this.isShowntable;
    // this.isShownform =  this.isShownform;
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
      travelpurpose: [""],
      BudgetHead: [""],
      SanctionedAmount: [""],
      ReceivedAmount: [""],
      ExpenditureDone: [""],
      UsableBalance: [""],
      selectType: [""],
      selectHead: [""],
      selectSubHead: [""],
      equimentQty: [""],
      estimatedCost: [""],
      purchaseQty: [""],
      actualcost: [""],
      attachbill: [""],
      EComment: [""],
      proposedQuotation: [""],
    });
  }
  // Method to insert data into database through NestJS
  submit(event) {
    //
    // event.preventDefault();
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
        travelpurpose: formVal.travelpurpose,
        BudgetHead: formVal.BudgetHead,
        SanctionedAmount: formVal.SanctionedAmount,
        ReceivedAmount: formVal.ReceivedAmount,
        ExpenditureDone: formVal.ExpenditureDone,
        UsableBalance: formVal.UsableBalance,
        selectType: formVal.selectType,
        selectHead: formVal.selectHead,
        selectSubHead: formVal.selectSubHead,
        equimentQty: formVal.equimentQty,
        estimatedCost: formVal.estimatedCost,
        purchaseQty: formVal.purchaseQty,
        actualcost: formVal.actualcost,
        attachbill: formVal.attachbill,
        EComment: formVal.EComment,
        proposedQuotation: formVal.proposedQuotation,

      }
      Swal.fire('Success!', 'Success !', 'success');
      this._ApprovedItemPurchasePermissionService.postData(dataToSend).subscribe(data1 => {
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
    this.ngduration = null
  }
  //Method for append data into fields
  editClickHandler(id) {
    // //
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._ApprovedItemPurchasePermissionService.getFormData(id).subscribe(data => {
      this.updateID = data.id;
      this.angForm.setValue({
        name: data.name,
        department: data.department,
        schemeName: data.schemeName,
        projectTitle: data.projectTitle,
        fundAgency: data.fundAgency,
        duration: data.duration,
        proposedAmt: data.proposedAmt,
        travelpurpose: data.travelpurpose,
        BudgetHead: data.BudgetHead,
        SanctionedAmount: data.SanctionedAmount,
        ReceivedAmount: data.ReceivedAmount,
        ExpenditureDone: data.ExpenditureDone,
        UsableBalance: data.UsableBalance,
        selectType: data.selectType,
        selectHead: data.selectHead,
        selectSubHead: data.selectSubHead,
        equimentQty: data.equimentQty,
        estimatedCost: data.estimatedCost,
        purchaseQty: data.purchaseQty,
        actualcost: data.actualcost,
        attachbill: data.attachbill,
        EComment: data.EComment,
        TravelData: this.multitravel,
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
  // updateData() {
  //   let data = this.angForm.value;
  //   data['id'] = this.updateID;
  //   this._ApprovedItemPurchasePermissionService.updateData(data).subscribe(() => {
  //     Swal.fire('Success!', 'Record Updated Successfully !', 'success');
  //     this.showButton = true;
  //     this.updateShow = false;
  //     this.newbtnShow = false;

  //     this.resetForm();
  //   })
  // }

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
        this._ApprovedItemPurchasePermissionService.deleteData(id).subscribe(data1 => {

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
    // this.selectedDuration = null;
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
    this.angForm.controls["department"].reset();
    this.angForm.controls["schemeName"].reset();
    this.angForm.controls["fundAgency"].reset();
    this.angForm.controls["duration"].reset();
    this.child.resetForm();
  }




  AddData() {
    const formVal = this.angForm.value;
    var object = {
      selectType: formVal.selectType,
      selectHead: formVal.selectHead,
      selectSubHead: formVal.selectSubHead,
      equimentQty: formVal.equimentQty,
      estimatedCost: formVal.estimatedCost,
    };

    if (formVal.selectType == "" || formVal.selectType == null) {
      Swal.fire(
        "info!",
        "Please Insert Mandatory Record for type",
        "info"
      );

    }
    else if (formVal.selectHead == "" || formVal.selectHead == null) {
      Swal.fire(
        "info!",
        "Please Insert Mandatory Record for Head!",
        "info"
      );

    }
    else if (formVal.selectSubHead == "" || formVal.selectSubHead == null) {
      Swal.fire(
        "info!",
        "Please Insert Mandatory Record for Sub Head!",
        "info"
      );

    }
    else if (formVal.equimentQty == "" || formVal.equimentQty == null) {
      Swal.fire(
        "info!",
        "Please Insert Mandatory Record for Equipment Quantity!",
        "info"
      );

    }

    else {
      this.multigrid.push(object);
    }


    this.resetgrid()
  }

  editgrid(id) {
    this.gridIndex = id;
    this.gridID = this.multigrid[id].id;
    this.gridTrue = true;
    this.showbtn = false;
    this.updateshowbtn = true;
    this.editbutton = true;
    this.angForm.patchValue({
      selectType: this.multigrid[id].selectType,
      selectHead: this.multigrid[id].selectHead,
      selectSubHead: this.multigrid[id].selectSubHead,
      equimentQty: this.multigrid[id].equimentQty,
      estimatedCost: this.multigrid[id].estimatedCost,
    });
  }
  updateData() {
    let index = this.gridIndex;
    this.showbtn = false;
    this.updateshowbtn = true;
    const formVal = this.angForm.value;
    var object = {
      selectType: formVal.selectType,
      selectHead: formVal.selectHead,
      selectSubHead: formVal.selectSubHead,
      equimentQty: formVal.equimentQty,
      estimatedCost: formVal.estimatedCost,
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
    this.multigrid.push();
    this.angForm.controls['selectType'].reset();
    this.angForm.controls['selectHead'].reset();
    this.angForm.controls['selectSubHead'].reset();
    this.angForm.controls['equimentQty'].reset();
    this.angForm.controls['estimatedCost'].reset();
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
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl?.files ? inputEl.files[0] : null;
    if (!file) {
      return;
    }

    const maxSizeBytes = 10 * 1024 * 1024; // 10 MB limit
    if (file.size > maxSizeBytes) {
      Swal.fire({
        title: 'फाइल मर्यादा ओलांडली!',
        text: 'निवडलेली खरेदी बिल फाइल १० MB पेक्षा मोठी आहे (' + (file.size / (1024 * 1024)).toFixed(2) + ' MB). कृपया १० MB पेक्षा कमी आकाराची फाइल निवडा.',
        icon: 'warning',
        confirmButtonText: 'ठीक आहे'
      });
      inputEl.value = '';
      return;
    }

    let value = file.name
    let value1 = (file as any)?.id || ''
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

  selectedDuration
  getDuration(event) {
    if (this.angForm.controls["department"] != null) {
      this.formSubmitted = false;
    }

    this.selectedDuration = event.$ngOptionLabel
  }

}
function code(code: any) {
  throw new Error('Function not implemented.');
}

