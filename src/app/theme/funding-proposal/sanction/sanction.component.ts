import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
//
import { NgSelectConfig } from "@ng-select/ng-select";
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { SanctionApprovalService } from '../sanction-approval/sanction-approval.service'
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown

import { first } from 'rxjs/operators';
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { AllocateProjectInchargeDropdownService } from "../../../shared/Dropdown/AllocateProjectIncharge.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { EmployeeDropdownService } from "../../../shared/Dropdown/Employeedropdown.service";
import * as moment from 'moment';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { OpenBudgetHeadService } from '../../sanctionedProjects/open-budget-head/open-budget-head.service';

import { withFileToken } from 'src/app/shared/file-url';
// For fetching values from backend

class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
interface SanctionProposal {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  cost: string;
  projectIncharge: string;
  sandate: string;
  channelSignedDocument: string;
  uploadForwordingLetter: string;
  uploadPreSanctionedLetter: string;
  selectDate: string;
}

@Component({
  selector: 'app-sanction',
  templateUrl: './sanction.component.html',
  styleUrls: ['./sanction.component.scss']
})
export class SanctionComponent implements OnInit {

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
  budgetDataHead = ['Type', 'Budget Head', 'Head', 'Sub Head', 'Quantity', 'Estimated Cost']
  tabledata: boolean = false
  clickButton: boolean = false
  isShowntable: boolean = true; // show by default
  isShownform: boolean = false; // hidden by default
  // datatable variables
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  showbtn: boolean = true;
  ngfinyear: any
  // for static Dropdown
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
  selectedDuration: number;
  budgetData = []
  budgetData1 = []
  // for date control
  maxDate: Date;
  minDate: Date;
  bsValue
  disabledate
  // variable for date
  datemax: string;
  name: any;
  department: any;
  projectTitle: any;
  fundAgency: any;
  showImage: boolean;
  //dropdown ngModel variables
  ngduration: any = null
  ngDepartment: any = null
  ngschemename: any = null
  ngfundAgency: any = null
  ngselectHead: any = null
  ngselectSubHead: any = null
  fundAgencyname: any[];
  projectInchargename: any[];
  duration: any[];
  departmentname: any[];
  schemename: any[];
  selectHead: any[];
  selectSubHead: any[];
  ngprojectIncharge
  projectIncharge: any[];
  page: number = 1;
  filterData = {};
  SanctionProposal: SanctionProposal[];
  Inchargename = []
  id
  priority
  documentMaster1 = []
  document = []
  showFields: boolean = false;
  Types = [
    { id: 1, name: "Recurring" },
    { id: 2, name: "Non Recurring" },
  ];
  constructor(
    private http: HttpClient,
    private config: NgSelectConfig,
    private _SanctionApprovalService: SanctionApprovalService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _DurationDropdown: DurationDropdownService,
    public _AllocateProjectInchargeDropdown: AllocateProjectInchargeDropdownService,
    private _newProposal: NewProposalService,
    private _Employee: EmployeeDropdownService,
    public sanitizer: DomSanitizer,
    public router: Router,
    public _documentDropdown: DocumentDropdownService,
    private _OpenBudgetHeadService: OpenBudgetHeadService,
  ) {

    this.maxDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID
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
            this.url + '/funding-agencies/statusZero',
            dataTableParameters
          ).subscribe(resp => {
            this.SanctionProposal = resp.data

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
          title: 'Name',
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
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
        {
          title: 'Cost',
          data: 'TRAN_AMOUNT'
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
    this._SanctionApprovalService.getinchargeData().pipe(first()).subscribe((data) => {
      data.forEach(ele => {

        if (ele.empRole.CODE == 6 || ele.empRole.CODE == 7 || ele.empRole.CODE == 8) {
          let obj = { label: ele.employeeid.NAME, value: ele.employeeid.EMP_CODE };
          this.Inchargename.push(obj)
        }
        this.projectInchargename = this.Inchargename;
      })

    });

    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {

      data.forEach(element => {

        if (element.name == 6) {
          this.documentMaster1.push(element);
        }
      })
      this.document = this.documentMaster1;
    });

    this._newProposal.getData().pipe(first()).subscribe((data) => {
      this.selectHead = data;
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
    this.router.navigate(['/fundingproposal/pendingfromsanction']);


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
      cost: [""],
      uploadSynopsisSanction: [""],
      consentletterSanction: [""],
      endorsementletterSanction: [""],
      projectIncharge: [""],
      sandate: [""],
      channelSignedDocument: [""],
      uploadForwordingLetter: [""],
      uploadPreSanctionedLetter: [""],
      selectDate: [""],
      UploadPreSanctionedLetter: [""],
      SANCTION_DATE: [""],
      PROJECT_START_DATE: [''],
      PROJECT_END_DATE: [''],
      SANCTION_REMARK: [''],
      YEAR: [""],
      SANCTION_YEAR_AMOUNT: [""],
      ITEM_TYPE: [""],
      ITEM_HEAD_CODE: [""],
      ITEM_SUB_HEAD_CODE: [""],
      ITEM_QTY: [""],
      ITEM_COST: [""],
      SANCTION_HOD_REMARK: [""],
    });
    this.angForm.controls['department'].disable()
    this.angForm.controls['schemeName'].disable()
    this.angForm.controls['fundAgency'].disable()
    this.angForm.controls['duration'].disable()
  }
  // Method to insert data into database through NestJS
  submitApprove(event) {
    debugger
    let date
    let date1
    event.preventDefault();
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        HOD_COMMENT: formVal.SANCTION_HOD_REMARK,
        HOD_APPROVAL: 1,
        TRAN_NO: this.id,
        AGENCY_CODE: this.ngfundAgency
      }

      this._SanctionApprovalService.approveDataHOD(dataToSend).subscribe({
        next: (data1) => {
          Swal.fire('Success!', 'Sanction Letter Approved Successfully !', 'success');
          this.formSubmitted = false;
          this.isShowntable = true;
          this.router.navigate(['/fundingproposal/pendingfromsanction']);
        },
        error: (error) => {
          if (error.status === 500) {
            Swal.fire({
              title: '',
              text: "The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.",
              icon: 'warning',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
            this.router.navigate(['/fundingproposal/pendingfromsanction']);

          } else if (error.status === 404) {
            Swal.fire({
              title: '',
              text: "Failed to load resource (Error Code: 404)",
              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
          } else {
            console.error('Unexpected error:', error);
            Swal.fire({
              title: 'Unexpected Error',
              text: error.message || 'Something went wrong.',
              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
          }
        }
      });

    }

  }
  submitApproveTable(event) {
    event.preventDefault();
    this.formSubmitted = true;

    const data: any = localStorage.getItem('user');
    const result = JSON.parse(data);

    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        TABLE_APPROVAL: 1,
        TABLE_COMMENT: formVal.SANCTION_HOD_REMARK,
        TRAN_NO: this.id,
        DPT_CODE: this.ngDepartment
      };

      this._SanctionApprovalService.approveDataTable(dataToSend).subscribe({
        next: (response) => {
          Swal.fire('Success!', 'Sanction Letter Approved Successfully!', 'success');
          this.formSubmitted = false;
          this.isShowntable = true;
          this.router.navigate(['/fundingproposal/pendingfromsanction']);
        },
        error: (error) => {
          console.error('API Error:', error);

          // Use standard `error.status` from HttpErrorResponse
          if (error.status === 500) {
            Swal.fire({
              title: '',
              text: "The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.",
              icon: 'warning',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
            this.router.navigate(['/fundingproposal/pendingfromsanction']);
          } else if (error.status === 404) {
            Swal.fire({
              title: '',
              text: 'Failed to load resource (Error Code: 404)',
              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
          } else {
            Swal.fire({
              title: 'Unexpected Error',
              text: error.message || 'Something went wrong.',
              icon: 'error',
              confirmButtonColor: '#229954',
              confirmButtonText: 'OK'
            });
          }

          // Reset form status even if error occurs
          this.formSubmitted = false;
          this.isShowntable = true;
        }
      });
    }
  }


  submitReject(event) {
    let date
    let date1
    event.preventDefault();
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        HOD_COMMENT: formVal.SANCTION_HOD_REMARK,
        HOD_APPROVAL: 2,
        TRAN_NO: this.id
      }

      this._SanctionApprovalService.rejectDataHOD(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Sanction Letter Rejected Successfully !', 'success');
        this.formSubmitted = false;
        this.isShowntable = true
        this.router.navigate(['/fundingproposal/pendingfromsanction']);
      });
    }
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

  }
  submitRejectTable(event) {
    let date
    let date1
    event.preventDefault();
    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        TABLE_APPROVAL: 2,
        TABLE_COMMENT: formVal.SANCTION_HOD_REMARK,
        TRAN_NO: this.id
      }

      this._SanctionApprovalService.approveDataTable(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Sanction Letter Rejected Successfully !', 'success');
        this.formSubmitted = false;
        this.isShowntable = true
        this.router.navigate(['/fundingproposal/pendingfromsanction']);
      });
    }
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

  }

  reject() {
    let date
    let date1

    this.formSubmitted = true;
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);

    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        'FUNDING_AGENCY_STATUS': 2,
        'SANCTION_DATE': (formVal.SANCTION_DATE == '' || formVal.SANCTION_DATE == 'Invalid date' || formVal.SANCTION_DATE == undefined) ? date = '' : date = moment(formVal.SANCTION_DATE).format('DD/MM/YYYY'),
        'PROJECT_START_DATE': (formVal.PROJECT_START_DATE == '' || formVal.PROJECT_START_DATE == 'Invalid date' || formVal.PROJECT_START_DATE == undefined) ? date1 = '' : date1 = moment(formVal.PROJECT_START_DATE).format('DD/MM/YYYY'),
        'PROJECT_END_DATE': formVal.PROJECT_END_DATE,
        'SANCTION_REMARK': formVal.SANCTION_REMARK,
        'STATUS_CODE': 2,
        'TRAN_NO': this.updateID,
        'Document': this.imageObject

      }

      this._SanctionApprovalService.updateData(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Sanction Letter Rejected Successfully !', 'success');
        this.formSubmitted = false;
        this.isShowntable = true
        this.router.navigate(['/fundingproposal/forwaredtoSanctionApproval']);
      });

    }
    error => {

      if (error.error.statusCode == 500) {
        Swal.fire({
          title: '',
          text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
          icon: 'warning',
          confirmButtonColor: '#229954',
          confirmButtonText: 'OK'
        })
        this.router.navigate(['/fundingproposal/forwaredtoSanctionApproval']);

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
  }
  sanctionletterdate
  projectstartdate
  projectenddate
  //Method for append data into fields
  editClickHandler(id) {

    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._SanctionApprovalService.getFormData(id).subscribe(data => {

      this.updateID = data.id;
      this.angForm.setValue({
        name: data.name,
        department: data.department,
        schemeName: data.schemeName,
        projectTitle: data.projectTitle,
        fundAgency: data.fundAgency,
        duration: data.duration,
        cost: data.cost,
        projectIncharge: data.projectIncharge,
        sandate: data.sandate,
        channelSignedDocument: data.channelSignedDocument,
        uploadForwordingLetter: data.uploadForwordingLetter,
        uploadPreSanctionedLetter: data.uploadPreSanctionedLetter,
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
    this._SanctionApprovalService.updateData(data).subscribe(() => {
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
        this._SanctionApprovalService.deleteData(id).subscribe(data1 => {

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
    this.selectedDuration = null;
    this.selectprojincharge = null;
    this.name = null;
    this.department = null;
    this.projectTitle = null;
    this.fundAgency = null;
    this.formSubmitted = false;
    this.ngduration = null;
    this.ngprojectIncharge = null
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

  approve() {
    Swal.fire("info", "Work in progress!!", "info");
  }

  // program to get the file icon preview
  url1: any
  showPdf: boolean = false
  showExcel: boolean = false
  showWord: boolean = false
  showOther: boolean = false
  synopsis: any
  proposeDoc
  fundingDoc
  imageObject1
  selectedImgArrayDetails1
  selectedImagePreview1
  selectedImagePreview2
  selectedImgArrayDetails2
  imageObject2
  department1: boolean = false
  AddDate
  griddata = [];
  employee_code
  proposeDoc2
  sanctionletter
  viewClickHandler(TRAN_NO) {

    this.isShowntable = false
    this.isShownform = true
    this.department1 = true

    this.imageObject2 = []
    this.selectedImgArrayDetails2 = []


    this._newProposal.getFormData(TRAN_NO).subscribe(data => {

      this._OpenBudgetHeadService.getFormData(TRAN_NO).subscribe(data1 => {
        this.proposeDoc2 = data1.fundingAgency
      })
      this.sanctionletterdate = data.SANCTION_DATE
      this.projectstartdate = data.PROJECT_START_DATE
      this.projectenddate = data.PROJECT_END_DATE
      this.employee_code = data.EMP_CODE

      this.showButton = true;

      this.newbtnShow = true;
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.updateShow = false;
      } else {
        this.updateShow = true;
      }
      this.updateID = data.TRAN_NO;
      this.AddDate = moment(data.SYSADD_DATETIME).format('DD/MM/YYYY');

      this.proposeDoc = data.proposalAttachment



      this.fundingDoc = data.fundingAgencyAttach
      for (const [key, value] of Object.entries(data.fundingAgencyAttach)) {

        let selectedObj2 = {};
        let id = data.fundingAgencyAttach[key].DOC_CODE;
        selectedObj2[id] = withFileToken(environment.base_url + '/' + data.fundingAgencyAttach[key].ATTACH_PATH);
        this.selectedImagePreview2 = selectedObj2[id];
        this.imageObject2.push(selectedObj2)
        this.selectedImgArrayDetails2.push(selectedObj2);
      }
      data.SanctionBudgetTran.forEach(element => {
        if (element.ITEM_TYPE == 'Non Recurring') {
          this.griddata.push(element)
        }
      });
      data.SanctionBudgetTran.forEach(element => {
        if (element.ITEM_TYPE == 'Recurring') {
          this.griddata.push(element)
        }
      });
      this.angForm.patchValue({
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'cost': data.TRAN_AMOUNT,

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


  urlMap1: SafeResourceUrl
  urlMap2: SafeResourceUrl
  documentUrl = this.url + '/'
  viewImagePreviewdata(ele, CODE) {
    console.log("CODE - >>", CODE)
    this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

  viewImagePreviewdata1(ele, CODE) {
    this.urlMap2 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }


  getDuration(event) {
    if (this.angForm.controls["department"] != null) {
      this.formSubmitted = false;
    }
    this.selectedDuration = event.$ngOptionLabel

  }
  imageObject = new Array();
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
  selectedImgArrayDetails = [];
  selectedImagePreview: string = "";

  urlMap: SafeResourceUrl
  viewImagePreview(ele, id) {
    if (this.selectedImgArrayDetails.length != 0) {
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
    } else {
      this.isImgPreview = false
      this.selectedImagePreview = ''
      this.urlMap = ''
    }
  }
  ngstartdate: any
  onValueChange(value: Date): void {

    let data = value;
    if (data == null) {

    } else {
      var duration = this.angForm.controls['duration'].value
      var year = data.getFullYear();
      var month = new Date(data).getMonth();
      var day = new Date(data).getDate();
      var exe_day = month + Number(duration)
      var nextDate = new Date(year, exe_day, day);
      var enddate = new Date(nextDate);
      this.angForm.patchValue({
        PROJECT_END_DATE: moment(enddate).format('DD/MM/YYYY')
      })
    }
  }

  clickme() {

    this.budgetDataHead.forEach(element => {
    });
    if (this.angForm.controls['YEAR'].value != null && this.angForm.controls['SANCTION_YEAR_AMOUNT'].value) {
      let data = this.angForm.controls['YEAR'].value;
      let str = "Sanctioned Amount of " + data
      this.budgetDataHead.push(str)
      this.tabledata = true
      this.clickButton = true
    } else {
      Swal.fire('Info', 'Please Fill Year And Sanction Amount', 'info');
      this.angForm.controls['YEAR'].reset();
    }

  }
  financeYear
  checkYear(data) {
    let finYear
    var sysDate = new Date()
    var year = sysDate.getFullYear();
    var month = new Date().getMonth();
    month > 2 ? finYear = year : finYear = year - 1
    let yr = finYear + 1
    this.financeYear = finYear + '-' + yr
    if (this.financeYear != data) {
      Swal.fire('Info', 'Please Enter Current Year', 'info');
      this.angForm.controls['YEAR'].reset();
    } else if (this.financeYear == data) {
      this.budgetData.forEach(element => {
        if (element.prosanctionedbudget.find(data1 => data1['YEAR'] == data)) {
          Swal.fire('Info', 'This year is already exists', 'info');
          this.angForm.controls['YEAR'].reset();
        }

      });



    }
  }

  addhyphen(data) {

    let date = new Date().getFullYear() + 1;
    let result = Number(data);
    if (result > date) {
      Swal.fire("Warning!", "please enter valid Year ", "warning");

    }
    else {
      if (data.length == 4) {
        result += 1;
        this.ngfinyear = data + "-" + result;
      }

    }
  }

  gridID: number;
  gridIndex: number;


  showbtn1: boolean = true;
  updateshowbtn: boolean = false;
  editbutton: boolean;

  getcode(event) {
    this.ngselectSubHead = null
    this._newProposal.getDatasubitem(event.CODE).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
    });
  }

  griddata1 = []
  //Method for add data in html grid 
  AddData() {
    const formVal = this.angForm.value;
    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: formVal.ITEM_HEAD_CODE.CODE,
      ITEM_HEAD_NAME: formVal.ITEM_HEAD_CODE.NAME,
      ITEM_SUB_HEAD_CODE: formVal.ITEM_SUB_HEAD_CODE.CODE,
      ITEM_SUB_HEAD_NAME: formVal.ITEM_SUB_HEAD_CODE.NAME,
      ITEM_QTY: formVal.ITEM_QTY,
      ITEM_COST: (Number(formVal.ITEM_COST)).toFixed(2),
    };

    if (formVal.ITEM_TYPE == "" || formVal.ITEM_TYPE == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for type!", "info");
    }

    else if (formVal.ITEM_COST == "" || formVal.ITEM_COST == null) {
      Swal.fire("Warning!", "Please Insert Mandatory Record for Equipment Cost", "info");
    }
    else {
      this.griddata.push(object);

    }
    this.resetgriddata();
  }
  temphead
  tempsubhead
  gridTrue: boolean;
  //Method for patch/apend data in html grid id wise 
  editgrid(id) {
    this.gridIndex = id;
    this.gridID = this.griddata[id].CODE;
    this.gridTrue = true;
    this.showbtn1 = false;
    this.updateshowbtn = true;
    this.editbutton = true;
    this.ngselectHead = this.griddata[id].ITEM_HEAD_CODE,
      this.temphead = this.ngselectHead
    this._newProposal.getDatasubitem(this.ngselectHead).pipe(first()).subscribe((data) => {
      this.selectSubHead = data;
      this.ngselectSubHead = this.griddata[id].ITEM_SUB_HEAD_CODE
      this.tempsubhead = this.ngselectSubHead
      this.angForm.patchValue({
        ITEM_SUB_HEAD_CODE: this.griddata[id].ITEM_SUB_HEAD_NAME
      })
    });

    this.angForm.patchValue({
      ITEM_TYPE: this.griddata[id].ITEM_TYPE,
      ITEM_HEAD_CODE: this.griddata[id].ITEM_HEAD_NAME,
      ITEM_QTY: this.griddata[id].ITEM_QTY,
      ITEM_COST: (Number(this.griddata[id].ITEM_COST)).toFixed(2),
    });
  }
  //Method for Update data in html grid id wise 
  updategridData() {
    let index = this.gridIndex;
    this.showbtn1 = false;
    this.updateshowbtn = true;
    const formVal = this.angForm.value;

    var object = {
      ITEM_TYPE: formVal.ITEM_TYPE,
      ITEM_HEAD_CODE: formVal.ITEM_HEAD_CODE.CODE,
      ITEM_HEAD_NAME: formVal.ITEM_HEAD_CODE.NAME,
      ITEM_SUB_HEAD_CODE: formVal.ITEM_SUB_HEAD_CODE.CODE,
      ITEM_SUB_HEAD_NAME: formVal.ITEM_SUB_HEAD_CODE.NAME,
      ITEM_QTY: formVal.ITEM_QTY,
      ITEM_COST: (Number(formVal.ITEM_COST)).toFixed(2),
      CODE: this.gridID,
    };
    this.griddata[index] = object;
    this.resetgriddata();
  }
  //Method for Delete data in html grid id wise 
  deletegriddatabyid(id) {
    this.griddata.splice(id, 1);
  }

  delgriddata = []
  delgrid1(id) {
    this.delgriddata.push(this.griddata[id])
    this.griddata.splice(id, 1);
    if (this.griddata.length != 0) {
      let res = 0
      this.griddata.forEach(element => {
        res = Number(res) + Number(element.ITEM_COST)
      });
      this.angForm.patchValue({
        total: (Number(res)).toFixed(2)
      })
    } else {
      this.angForm.patchValue({
        total: 0.00
      })
    }
  }

  //Method for Reset data in html grid 
  resetgriddata() {
    this.angForm.controls["ITEM_TYPE"].reset();
    this.angForm.controls["ITEM_HEAD_CODE"].reset();
    this.angForm.controls["ITEM_SUB_HEAD_CODE"].reset();
    this.angForm.controls["ITEM_QTY"].reset();
    this.angForm.controls["ITEM_COST"].reset();

  }
  calculateamt($event) {
    let value = Number($event.target.value);
    let amount = this.angForm.controls['SANCTION_YEAR_AMOUNT'].value
    let res = 0
    let res1 = 0
    if (this.griddata.length != 0) {

      this.griddata.forEach(element => {
        res1 = Number(res1) + Number(element.ITEM_COST)
      });

      res = Number(res1) + Number(value)
      if (res > amount) {
        Swal.fire({
          icon: 'warning',
          title: 'मर्यादा ओलांडली!',
          text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
          confirmButtonText: 'ठीक आहे',
          confirmButtonColor: '#e0a030'
        });
        this.angForm.controls['ITEM_COST'].reset()
      } else {
        this.angForm.patchValue({
          total: (Number(res)).toFixed(2)
        })
      }
    } else {

      res = Number(res) + Number(value)
      if (res > amount) {
        Swal.fire({
          icon: 'warning',
          title: 'मर्यादा ओलांडली!',
          text: 'मागणी केलेली रक्कम मंजूर रकमेपेक्षा जास्त आहे. कृपया मंजूर रकमेच्या मर्यादेतच मागणी भरा.',
          confirmButtonText: 'ठीक आहे',
          confirmButtonColor: '#e0a030'
        });
        this.angForm.controls['ITEM_COST'].reset()
      } else {
        this.angForm.patchValue({
          total: (Number(res)).toFixed(2)
        })
      }
    }
  }
  urlMap3: SafeResourceUrl
  viewImagePreviewdata2(ele, CODE) {

    this.urlMap3 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

}
