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
import { MarkPaymentService } from './mark-payment.service'
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { OpenBudgetHeadService } from '../open-budget-head/open-budget-head.service';
// For fetching values from backend
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import moment from 'moment';

import { withFileToken } from 'src/app/shared/file-url';
import { flowSuccess, MENU } from 'src/app/shared/flow-message';
interface MARKPAY {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  proposedAmt: string;
  SanctionedDate: string;
  uploadSynopsis: string;
  channelsigneddoc: string;
  endorsementletter: string;
  forwardingletter: string;
  outwordNo: string;
  ReceiptDate: string;
  DepositeAmount: string;
  cdate: string;
  UploadReceipt: string;
  Receiptno: string;
}
@Component({
  selector: 'app-mark-payment',
  templateUrl: './mark-payment.component.html',
  styleUrls: ['./mark-payment.component.scss']
})
export class MarkPaymentComponent implements OnInit {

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
  selectedDuration: number;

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
  id
  showFields: boolean = false;

  constructor(
    private http: HttpClient,
    private _MarkPaymentService: MarkPaymentService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    private _OpenBudgetHeadService: OpenBudgetHeadService,
    public sanitizer: DomSanitizer,
    public _documentDropdown: DocumentDropdownService,
    public router: Router,
  ) {
    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    this.route.params.subscribe(params => {
      console.log("Params", params)
      this.id = params['data'];
    })
    if (this.id == undefined) {
      this.showFields = false
    } else {
      this.showFields = true
      this.editClickHandler(this.id)
    }
  }

  documentMaster = []
  documentMaster1 = []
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

    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {

      data.forEach(element => {
        if (element.name == 3) {
          this.documentMaster1.push(element);
        }
        // this.documentMaster.push()
      })

      this.documentMaster = this.documentMaster1;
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

    this.router.navigateByUrl("/sanctionedProjects/markPaymentReceipt");

    // this.isShowntable = this.isShowntable;
    // this.isShownform =  this.isShownform;
    // this.isShowntable = true; // show by default
    // this.isShownform = false; // hidden by default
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
      SanctionedDate: [""],
      uploadSynopsis: [""],
      channelsigneddoc: [""],
      endorsementletter: [""],
      forwardingletter: [""],
      outwordNo: ["", Validators.required],
      ReceiptDate: ["", Validators.required],
      DepositeAmount: ["", Validators.required],
      cdate: [""],
      UploadReceipt: ["", Validators.required],
      Receiptno: ["", Validators.required],
    });
  }
  // Method to insert data into database through NestJS
  submit(event) {
    event.preventDefault();
    this.formSubmitted = true;
    let date
    // if (this.angForm.valid) {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      TRAN_NO: this.id,
      RECEIPT_NO: formVal.Receiptno,
      RECEIPT_DATE: formVal.ReceiptDate,
      DEPOSIT_AMOUNT: formVal.DepositeAmount,
      DATE: (formVal.cdate == '' || formVal.cdate == 'Invalid date' || formVal.cdate == undefined) ? date = '' : date = moment(formVal.cdate).format('DD/MM/YYYY'),
      RECEIPT_ATTACHMENT: this.imageObject,
      USER_NAME: result.USERNAME

    }

    this._MarkPaymentService.postData(dataToSend).subscribe(data1 => {
      flowSuccess('हप्त्याची पावती व रक्कम नोंदवली', `ही रक्कम प्रकल्पाच्या 'प्राप्त रक्कम' मध्ये मोजली जाईल. ती ${MENU.proposalProgress} पेजवर दिसेल. आता <b>PI</b> ला या प्रकल्पासाठी ${MENU.travelRequestNew} आणि ${MENU.itemRequestNew} करता येतील. PI च्या डॅशबोर्डवरही तशी सूचना दिसेल.`);
      this.formSubmitted = false;
      this.router.navigateByUrl("/sanctionedProjects/markPaymentReceipt");
    });
    // }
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
  isImgPreview: boolean = false

  selectedImagePreview: string = "";
  urlMap: SafeResourceUrl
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

  imageObject1
  imageObject2
  selectedImgArrayDetails1
  selectedImgArrayDetails2
  selectedImagePreview1
  selectedImagePreview2
  proposeDoc1
  proposeDoc
  proposeDoc2
  AddDate
  existingPayments: any[] = [];
  totalSanctionedAmt = 0;
  totalReceivedAmt = 0;
  remainingBalanceAmt = 0;
  //Method for append data into fields
  editClickHandler(id) {

    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;

    this._OpenBudgetHeadService.getFormData(id).subscribe(data => {
      this.updateID = data.TRAN_NO;
      this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');

      // this.griddata = data.proposedBudget
      this.selectedDuration = data.PROJECT_PERIOD
      this.proposeDoc = data.proposalAttachment
      this.proposeDoc1 = data.fundingAgencyAttach
      this.proposeDoc2 = data.fundingAgency
      this.existingPayments = data.paymentTran || [];
      const toNum = (v: any) => { const x = Number(String(v ?? '0').replace(/,/g, '')); return isFinite(x) ? x : 0; };
      const sancRows = data.sancamount || [];
      const sumYr = sancRows.reduce((s: number, r: any) => s + toNum(r.SANCTION_YEAR_AMOUNT), 0);
      const maxTot = sancRows.reduce((m: number, r: any) => Math.max(m, toNum(r.TOTAL_SANCTION_AMT)), 0);
      const budTot = (data.SanctionBudgetTran || []).reduce((s: number, r: any) => s + toNum(r.ITEM_SANC_COST || r.ITEM_COST), 0);
      this.totalSanctionedAmt = Math.max(sumYr, maxTot) || budTot || toNum(data.TRAN_AMOUNT);
      this.totalReceivedAmt = this.existingPayments.reduce((s: number, r: any) => s + toNum(r.DEPOSIT_AMOUNT), 0);
      this.remainingBalanceAmt = Math.max(0, this.totalSanctionedAmt - this.totalReceivedAmt);
      // this.budgetHeadName = data.proposedBudget
      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,
        'SanctionedDate': data.SANCTION_DATE,

        // proposed budget data
        // 'GRIDDATA': this.griddata,
      })

      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })
      this.imageObject1 = []
      this.selectedImgArrayDetails1 = []
      this.imageObject2 = []
      this.selectedImgArrayDetails2 = []

      for (const [key, value] of Object.entries(data.proposalAttachment)) {

        let selectedObj1 = {};
        let id = data.proposalAttachment[key].DOC_CODE;
        selectedObj1[id] = withFileToken(environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH);
        this.selectedImagePreview1 = selectedObj1[id];
        this.imageObject1.push(selectedObj1)
        this.selectedImgArrayDetails1.push(selectedObj1);
      }

      for (const [key, value] of Object.entries(data.fundingAgencyAttach)) {

        let selectedObj2 = {};
        let id = data.fundingAgencyAttach[key].DOC_CODE;
        selectedObj2[id] = withFileToken(environment.base_url + '/' + data.fundingAgencyAttach[key].ATTACH_PATH);
        this.selectedImagePreview2 = selectedObj2[id];
        this.imageObject1.push(selectedObj2)
        this.selectedImgArrayDetails1.push(selectedObj2);
      }


    })
  }


  documentUrl = this.url + '/'
  urlMap1: SafeResourceUrl
  urlMap2: SafeResourceUrl
  urlMap3: SafeResourceUrl
  viewImagePreviewdata(ele, CODE) {

    // this.selectedImagePreview = CODE;

    this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }
  viewImagePreviewdata2(ele, CODE) {

    this.urlMap3 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }
  viewImagePreviewdata1(ele, CODE) {

    // this.selectedImagePreview = CODE;

    this.urlMap2 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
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
    this._MarkPaymentService.updateData(data).subscribe(() => {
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
        this._MarkPaymentService.deleteData(id).subscribe(data1 => {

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
  // Reset Function for reset form
  resetForm() {
    this.createForm();
    this.formSubmitted = false;
    this.selectedDuration = null;
    this.showImage = false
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
    this.child?.resetForm();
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
  counter(i: number) {
    return new Array(i);
  }


}
