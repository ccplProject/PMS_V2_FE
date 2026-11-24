import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
import { NgSelectConfig } from "@ng-select/ng-select";
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { ForwardtoApexBodiesService } from './forwardto-apex-bodies.service'
import { ActivatedRoute, Router } from '@angular/router';
import { ColDef } from 'ag-grid-community';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { first } from 'rxjs/operators';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import * as moment from 'moment';

import { withFileToken } from 'src/app/shared/file-url';
// For fetching values from backend
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
interface FundingProposal {
  CODE: number,
  NAME: string
}
@Component({
  selector: 'app-forwardto-apex-bodies',
  templateUrl: './forwardto-apex-bodies.component.html',
  styleUrls: ['./forwardto-apex-bodies.component.scss']
})
export class ForwardtoApexBodiesComponent implements OnInit {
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
  // datatable variables
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  newbtnShow: boolean = false;
  //variable to get Id to update
  updateID: number = 0;
  maxDate: Date;
  minDate: Date;
  bsValue
  disabledate
  // variable for date
  datemax: string;
  documentUrl = this.url + '/'
  isShowntable: boolean = true; // show by default
  isShownform: boolean = false; // hidden by default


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
  FundingProposal: FundingProposal[];
  page: number = 1;
  filterData = {};
  documentMaster1 = []
  document = []
  proposeDoc = []
  id
  ngRoleMaster: any = null
  showFields: boolean = false;
  ngDate = new Date()

  constructor(
    private http: HttpClient,
    private _ForwardtoApexBodiesService: ForwardtoApexBodiesService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    private config: NgSelectConfig,
    public router: Router,
    public _DurationDropdown: DurationDropdownService,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    private _newProposal: NewProposalService,
    public _documentDropdown: DocumentDropdownService,
    public sanitizer: DomSanitizer,
  ) {


    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());

    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
    if (this.id == undefined) {
      this.showFields = false
    } else {
      this.showFields = true
      this.viewClickHandler(this.id)
    }


  }

  ngOnInit(): void {

    this.createForm();
    this.dtExportButtonOptions = {
      pagingType: 'full_numbers',
      paging: true,
      pageLength: 10,
      serverSide: true,
      processing: true,

      ajax: (dataTableParameters: any, callback) => {

        dataTableParameters.minNumber = dataTableParameters.start + 1;
        dataTableParameters.maxNumber =
          dataTableParameters.start + dataTableParameters.length;
        let datatableRequestParam: any;
        this.page = dataTableParameters.start / dataTableParameters.length;
        dataTableParameters.columns.forEach(element => {
          if (element.search.value != '') {

            let string = element.search.value;
            this.filterData[element.data] = string;
          } else {

            let getColumnName = element.data;
            let columnValue = element.value;
            if (this.filterData.hasOwnProperty(element.data)) {
              let value = this.filterData[getColumnName];
              if (columnValue != undefined || value != undefined) {
                delete this.filterData[element.data];
              }
            }
          }
        });
        dataTableParameters['filterData'] = this.filterData;
        let data: any = localStorage.getItem('user');
        let result = JSON.parse(data);

        this.http
          .post<DataTableResponse>(
            this.url + '/proposal/fundingStatusZero',
            dataTableParameters
          ).subscribe(resp => {
            this.FundingProposal = resp.data
            callback({
              recordsTotal: resp.recordsTotal,
              recordsFiltered: resp.recordsTotal,
              data: []
            });
          });

      },
      columnDefs: [{
        targets: '_all',
        defaultContent: ""
      }],
      columns: [
        {
          title: 'Action'
        },
        {
          title: ' Name',
          data: 'SHORT_NAME'
        },
        {
          title: 'Department',
          data: 'DEPT_CODE'
        },
        {
          title: 'Scheme name',
          data: 'scheme.NAME'
        },
        {
          title: 'Project Title',
          data: 'PROJECT_NAME'
        },
        {
          title: ' Funding Agency',
          data: 'funAjency.NAME'
        },
        {
          title: 'Channel Status',
          data: 'STATUS_CODE'
        },
        {
          title: 'Funding Agency Status',
          data: 'FUNDING_AGENCY_STATUS'
        },
      ],
      dom: 'Blrtip',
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

        if (element.name == 2) {
          this.documentMaster1.push(element);
        }
      })
      this.document = this.documentMaster1;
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


    this.router.navigate(['/fundingproposal/ForwaredToFundingAgency']);
  }
  // Method to handle validation of form
  createForm() {
    this.angForm = this.fb.group({
      name: ["", [Validators.pattern, Validators.required]],
      department: ["", [Validators.pattern, Validators.required]],
      schemeName: ["", [Validators.pattern, Validators.required]],
      projectTitle: ["", [Validators.pattern, Validators.required]],
      fundAgency: ["", [Validators.pattern, Validators.required]],
      duration: ["", [Validators.pattern, Validators.required]],
      cost: ["", [Validators.pattern, Validators.required]],

      channelSignedDocument: [""],
      uploadForwordingLetter: [""],
      outwordNo: [""],
      selectDate: [""],
    });

    this.angForm.controls['department'].disable()
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()
  }
  counter(i: number) {
    return new Array(i);
  }
  // Method to insert data into database through NestJS
  submit(event) {
    let date
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      'OUTWARD_NUMBER': formVal.outwordNo,
      'DATE': (formVal.selectDate == '' || formVal.selectDate == 'Invalid date' || formVal.selectDate == undefined) ? date = '' : date = moment(formVal.selectDate).format('DD/MM/YYYY'),
      'TRAN_TYPE': 2,
      'YEAR':1,
      'TRAN_NO': this.updateID,
      'FUNDING_AGENCY_CODE': this.ngfundAgency,
      'USER_NAME': result.USERNAME,
      'EMP_CODE': this.emp_Code,
      'Document': this.imageObject
    }
    // To clear form

    if (dataToSend.OUTWARD_NUMBER == '' || dataToSend.OUTWARD_NUMBER == null) {
      Swal.fire('Warning!', 'Please Enter Outward Number', 'warning');
    } else if (dataToSend.DATE == '' || dataToSend.DATE == null) {
      Swal.fire('Warning!', 'Please Enter Date', 'warning');
    } else {

      this._ForwardtoApexBodiesService.postData(dataToSend).subscribe(data1 => {

        Swal.fire('Success!', 'Proposal Successfully Forwarded!', 'success');
        this.router.navigate(['/fundingproposal/ForwaredToFundingAgency']);
        this.formSubmitted = false;
        this.isShowntable = true
        this.isShownform = false
        this.resetForm();
        this.ngduration = null

      });
    }

    //To clear form

  }
  // program to get the file icon preview
  url1: any
  showPdf: boolean = false
  showExcel: boolean = false
  showWord: boolean = false
  showOther: boolean = false
  synopsis: any

  // //Method for append data into fields
  editClickHandler(id) {
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._ForwardtoApexBodiesService.getFormData(id).subscribe(data => {

      this.updateID = data.id;
      this.angForm.setValue({
        name: data.name,
        department: data.department,
        schemeName: data.schemeName,
        projectTitle: data.projectTitle,
        fundAgency: data.fundAgency,
        duration: data.duration,
        cost: data.cost,
        channelSignedDocument: data.channelSignedDocument,
        uploadForwordingLetter: data.uploadForwordingLetter,
        outwordNo: data.outwordNo,
        selectDate: data.selectDate,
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
    this._ForwardtoApexBodiesService.updateData(data).subscribe(() => {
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
        this._ForwardtoApexBodiesService.deleteData(id).subscribe(data1 => {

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
    this.child.resetForm();
    this.showImage = false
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
  }


  ngAfterViewInit(): void {
  }

  UploadForword() { Swal.fire(" Uploaded !", "Success !", "success"); }
  selectedDuration

  getDuration(event) {
    if (this.angForm.controls["department"] != null) {
      this.formSubmitted = false;
    }
    this.selectedDuration = event.$ngOptionLabel

  }
  emp_Code
  gridID: number;
  gridIndex: number;
  griddata = [];
  showAgency: boolean = false
  show1Button: boolean = false
  imageObject = new Array();
  selectedImgArrayDetails = [];
  selectedImagePreview: string = "";
  imageObject1 = new Array();
  selectedImgArrayDetails1 = [];
  selectedImagePreview1: string = "";
  urlMap: SafeResourceUrl
  urlMap1: SafeResourceUrl
  AddDate
  viewClickHandler(TRAN_NO) {
    this.isShowntable = false
    this.isShownform = true
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {

      this.showButton = true;

      this.newbtnShow = true;

      if (data.STATUS_CODE == 1 && result.employee[0].empRole.CODE == 2) {
        this.updateShow = false;
        this.showAgency = true;
        this.show1Button = false;
      } else {
        this.updateShow = true;
        this.showAgency = false;
        this.show1Button = true;
      }

      this.updateID = data.TRAN_NO;
      this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');
      this.griddata = data.proposedBudget
      this.proposeDoc = data.proposalAttachment
      this.emp_Code = data.EMP_CODE
      this.angForm.patchValue({

        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'cost': data.TRAN_AMOUNT,

      })
      let amount = (Number(this.angForm.controls['cost'].value)).toFixed(2)
      this.angForm.patchValue({
        'cost': amount
      })
      this.imageObject1 = []
      this.selectedImgArrayDetails1 = []

      for (const [key, value] of Object.entries(data.proposalAttachment)) {

        let selectedObj1 = {};
        let id = data.proposalAttachment[key].DOC_CODE;
        selectedObj1[id] = withFileToken(environment.base_url + '/' + data.proposalAttachment[key].ATTACH_PATH);
        this.selectedImagePreview1 = selectedObj1[id];
        this.imageObject1.push(selectedObj1)
        this.selectedImgArrayDetails1.push(selectedObj1);
      }
    })

  }
  previewDoc(ele, CODE) {


    this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }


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

  // if (this.selectedImgArrayDetails.length != 0) {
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
  }
}
