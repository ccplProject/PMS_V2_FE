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
import { number } from 'ngx-custom-validators/src/app/number/validator';
import { withFileToken } from 'src/app/shared/file-url';
// datatable Properties for datatable response
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
// For fetching values from backend
interface InterfaceData {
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
  selector: 'app-resignation',
  templateUrl: './resignation.component.html',
  styleUrls: ['./resignation.component.scss']
})
export class ResignationComponent implements OnInit {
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

  // Store data from backend
  interfacevariable: InterfaceData[];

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
  channel = []

  documentMaster = []
  isImgPreview: boolean = false
  documentMaster1 = []

  @Input() childMessage: string;
  myDiv: any;
  ProposalData: any;
  id: any;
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
    // dynamic datatable
    this.dtExportButtonOptions = {
      pagingType: 'full_numbers',
      paging: true,
      pageLength: 10,
      serverSide: true,
      processing: true,

      ajax: (dataTableParameters: any, callback: (arg0: { recordsTotal: number; recordsFiltered: number; data: any[]; }) => void) => {

        dataTableParameters.minNumber = dataTableParameters.start + 1;
        dataTableParameters.maxNumber =
          dataTableParameters.start + dataTableParameters.length;
        let datatableRequestParam: any;
        this.page = dataTableParameters.start / dataTableParameters.length;
        dataTableParameters.columns.forEach((element: { search: { value: string; }; data: PropertyKey; value: any; }) => {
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
        this.http
          .post<DataTableResponse>(
            this.url + '/proposal/',
            dataTableParameters
          ).subscribe(resp => {
            this.interfacevariable = resp.data;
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
      ],
      dom: 'Blrtip',
    };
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

  allowanceGrid = []


  backButton: boolean = false
  // for navigate form to pending approval
  Back() {
    this.router.navigate(['/fellowship/request']);
  }
  Backapproved() {
    this.router.navigate(['/fellowship/approvedFellowship']);
  }
  BackChannel() {
    this.router.navigate(['/fellowship/PendingFellowshipRequestForApproval']);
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
      START_DATE: [''],
      END_DATE: [''],
      FELLOWSHIP: [''],
      LEAVE_DATE: [''],
      COMMENT: [''],
      TOTAL_PAYMENT: [''],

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
  imageObject1 = new Array();
  selectedImgArrayDetails1 = [];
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
      this.selectedImgArrayDetails1.push(selectedObj);
    }

  }


  selectedImagePreview: string = "";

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
  selectedImagePreview1: string = "";
  urlMap1
  // viewImagePreview1(ele, id) {
    

  //   for (const [key, value] of Object.entries(this.selectedImgArrayDetails1)) {
  //     let jsonObj = value;
  //     Object.keys(jsonObj).forEach(key => {

  //       this.isImgPreview = true
  //       this.selectedImagePreview1 = jsonObj[key];
  //       this.urlMap1 = this.sanitizer.bypassSecurityTrustResourceUrl(this.selectedImagePreview1);
       
  //     });
  //   }
  // }

  // Method to insert data into database through NestJS
  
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
  editClickHandler(CODE) {
    this._service.getFormData1(CODE).subscribe(data => {
      let data1: any = localStorage.getItem('user');
      let result = JSON.parse(data1);
      this.showButton = true;
      this.tran_no = data.TRAN_NO
      this.backButton = true;
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.UpdateButton = false;

      } else {
        this.UpdateButton = true;
      }

      this.updateID = data.TRAN_NO;
      if (data.STATUS_CODE == 1 || data.STATUS_CODE == 2) {
        this.backapprovedButton = true
      } else {
        this.backapprovedButton = false
      }
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.showButton = false
        this.backButton = true
        if (result.employee[0].empRole.APPROV_ACCESS == 1) {

          this._service.getChannelApproveData(CODE).subscribe(res => {

            if (res?.length != 0) {
              res.forEach(ele => {
                if (this.id == ele.FELLOW_ID) {

                  this.channel.push(ele)
                  if (ele.STATUS_CODE == 1 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority + 1)) {
                    this.ChannelNAME = result.employee[0].empRole.NAME
                    this.showChannel = true
                    this.showChannel1 = false
                    this.channelMessage = false

                  } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority < 9) {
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
        this.showButton = true
        this.showChannel = false
        this.backButton = false
        this.showtable = false
        this.showtable1 = false
      }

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

      let amount = (Number(this.angForm.controls['proposedAmt'].value)).toFixed(2)
      this.angForm.patchValue({
        'proposedAmt': amount
      })
      this.imageObject = []
      this.selectedImgArrayDetails = []


      this.CODE = data.CODE
      let selectedObj = {};
      let id = data.CODE;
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
  newaddAllowance() {

    const formVal = this.angForm.value;
    this.newgridUpdateShow = false
    let ng = this.ngallowance
    let obj = {
      ALLOWANCE_NAME: formVal.fellowshipa.NAME,
      ALLOWANCE_ID: formVal.fellowshipa.CODE,
      ALLOWANCE_AMOUNT: (Number(formVal.allowanceAmount)).toFixed(2),


    }
    this.newallowanceGrid.push(obj)

    this.resetAllownce()
  }
  allowanceGrid1 = []
  newallowanceGrid = []
  addAllowance1() {

    const formVal = this.angForm.value;
    this.gridUpdateShow1 = false
    let ng = this.ngallowance
    let obj = {
      START_DATE: moment(formVal.START_DATE).format('DD/MM/YYYY'),
      END_DATE: moment(formVal.END_DATE).format('DD/MM/YYYY'),
      FELLOWSHIP: (Number(formVal.FELLOWSHIP)).toFixed(2),


    }
    this.allowanceGrid1.push(obj)

    this.resetData()
  }
  LeaveGrid = []

  gridShowLeaveButton1: boolean = true
  gridUpdateLeaveShow1: boolean = false
  addLeave() {
    const formVal = this.angForm.value;
    this.gridUpdateLeaveShow1 = false
    let obj = {
      LEAVE_DATE: moment(formVal.LEAVE_DATE).format('DD/MM/YYYY'),
      COMMENT: formVal.COMMENT,


    }
    this.LeaveGrid.push(obj)

    this.resetLeaveData()
  }
  resetLeaveData() {
    this.angForm.controls['LEAVE_DATE'].reset()
    this.angForm.controls['COMMENT'].reset()
  }

  updategridData2() {
    let index = this.gridIndex;
    this.gridShowButton = false;
    this.gridUpdateShow = true;
    const formVal = this.angForm.value;
    var object = {
      START_DATE: moment(formVal.START_DATE).format('DD/MM/YYYY'),
      END_DATE: moment(formVal.END_DATE).format('DD/MM/YYYY'),
      FELLOWSHIP: (Number(formVal.FELLOWSHIP)).toFixed(2),


      id: this.gridID,
    };
    this.allowanceGrid1[index] = object;
    this.resetgrid();
  }

  gridLeaveID: number
  updateLeave() {
    let index = this.gridIndex;
    this.gridShowLeaveButton1 = false;
    this.gridUpdateLeaveShow1 = true;
    const formVal = this.angForm.value;
    var object = {
      LEAVE_DATE: moment(formVal.LEAVE_DATE).format('DD/MM/YYYY'),
      COMMENT: formVal.COMMENT,


      id: this.gridLeaveID,
    };
    this.LeaveGrid[index] = object;
    this.resetgrid();
  }

  editgrid2(id) {
    this.gridShowButton = false
    this.gridUpdateShow = true
    this.gridIndex = id;
    this.gridID = this.allowanceGrid1[id].fellowIallowance.CODE;

    this.angForm.patchValue({
      START_DATE: this.allowanceGrid1[id].START_DATE,
      END_DATE: this.allowanceGrid1[id].END_DATE,
      FELLOWSHIP: (Number(this.allowanceGrid1[id].FELLOWSHIP)).toFixed(2),

    });
  }
  editLeavegrid(id) {
    this.gridShowLeaveButton1 = false;
    this.gridUpdateLeaveShow1 = true;
    this.gridIndex = id;
   
    this.angForm.patchValue({
      LEAVE_DATE: this.allowanceGrid1[id].LEAVE_DATE,
      COMMENT: this.allowanceGrid1[id].COMMENT,

    });
  }
  resetData() {
    this.angForm.controls['START_DATE'].reset()
    this.angForm.controls['END_DATE'].reset()
    this.angForm.controls['FELLOWSHIP'].reset()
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
  newgridShowButton: boolean = true
  newgridUpdateShow: boolean = false

  neweditgrid1(id) {
    this.newgridShowButton = false
    this.newgridUpdateShow = true
    this.gridIndex = id;
    this.gridID = this.newallowanceGrid[id].fellowIallowance.CODE;

    this.ngallowance = this.newallowanceGrid[id].ALLOWANCE_ID
    this.angForm.patchValue({
      fellowshipa: this.newallowanceGrid[id].fellowIallowance.NAME,
      allowanceAmount: (Number(this.newallowanceGrid[id].ALLOWANCE_AMOUNT)).toFixed(2),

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
  newupdategridData1() {
    let index = this.gridIndex;
    this.newgridShowButton = true
    this.newgridUpdateShow = false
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
    this.newallowanceGrid[index] = object;
    this.resetAllownce()
  }

  delAllowanceGrid = []
  newdelAllowanceGrid = []

  // method for delete data in grid
  delgrid1(id) {
    
    this.delAllowanceGrid.push(this.allowanceGrid[id])
    this.allowanceGrid.splice(id, 1);
  }
  newdelgrid1(id) {
    
    this.newdelAllowanceGrid.push(this.newallowanceGrid[id])
    this.newallowanceGrid.splice(id, 1);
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

  delLeavegrid(id) {
    this.LeaveGrid.splice(id, 1);
  }


  // method for reset  grid
  resetgrid() {
    this.angForm.controls["StartDate"].reset();
    this.angForm.controls["Enddate"].reset();
    this.angForm.controls["fellowship"].reset();
    // this.angForm.controls["Allowance"].reset();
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

  submitforchannel($event) {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    event.preventDefault();
    this.formSubmitted = true;

     const formVal = this.angForm.value;
    const dataToSend = {
      CODE: this.id,
      CHANNEL_APPROVAL_ALLOCATION: 1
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
            // text: 'The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.',
            //  icon: 'error',
            text: "The server reported an error while saving. Please open the list and check whether this record was saved before you submit it again.",   // was: "Proposal Allocated Successfully !"
            icon: 'warning',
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
    debugger
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      FELLOW_ID: this.id,
      EMP_CODE: result.EMP_CODE,
      TRAN_NO: this.tran_no,
      Priority: result.employee[0].empRole.mstDocFlowMasterRole[0].Priority,
      EMP_ROLE_NAME: result.employee[0].empRole.NAME,
      role: result.employee[0].empRole.CODE,
      DATE: (formVal.DATE == '' || formVal.DATE == 'Invalid date' || formVal.DATE == undefined) ? date = '' : date = moment(formVal.DATE).format('DD/MM/YYYY'),
      USER_NAME: result.USERNAME,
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

  istrue: Boolean = false
  total_no = []
  submitApproval() {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;

    this._service.getFormDataPayment(this.id).subscribe(data1 => {
      
      if (data1.length != 0) {
        data1.forEach(element => {
          
          let number = Number(element.PAYMENT_NUMBER)
          this.total_no.push(number)


        });
      } else {
        const dataToSend = {
          TRAN_NO: this.tran_no,
          FELLOW_ID: this.id,
          TOTAL_PAYMENT: formVal.TOTAL_PAYMENT,
          PAYMENT_NUMBER: 1,
          allowanceGrid1: this.allowanceGrid1,
          newallowanceGrid: this.newallowanceGrid,
          LeaveGrid: this.LeaveGrid

        }

        this._service.postPaymentData(dataToSend).subscribe(data1 => {

          this.router.navigate(['/fellowship/approvedFellowship']);
          Swal.fire('Success!', 'Data Added Successfully !', 'success');
 
        });

      }

      let newtotal_no = Math.max(...this.total_no)
      const dataToSend = {
        TRAN_NO: this.tran_no,
        FELLOW_ID: this.id,
        TOTAL_PAYMENT: formVal.TOTAL_PAYMENT,
        PAYMENT_NUMBER: newtotal_no + 1,
        allowanceGrid1: this.allowanceGrid1,
        newallowanceGrid: this.newallowanceGrid,
        LeaveGrid: this.LeaveGrid

      }

      this._service.postPaymentData(dataToSend).subscribe(data1 => {

        this.router.navigate(['/fellowship/approvedFellowship']);
        Swal.fire('Success!', 'Data Added Successfully !', 'success');
 
      });

    })


  }


  submitResApproval() {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;




    const dataToSend = {
      TRAN_NO: this.tran_no,
      FELLOW_ID: this.id,
      RESIGNATION_REASON: formVal.COMMENT,
      DATE: moment(formVal.DATE).format('DD/MM/YYYY'),
      File: this.imageObject1,
    }

    this._service.resignFellow(dataToSend).subscribe(data1 => {

      this.router.navigate(['/fellowship/request']);
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
 
    });


  }

  submitResAppro(){
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      FELLOW_ID: this.id,
      TRAN_NO: this.tran_no,
      EMP_CODE: result.EMP_CODE,
      STATUS : 1
    }
   
      this._service.approveres(dataToSend).subscribe(data1 => {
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

  submitResrej(){
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      FELLOW_ID: this.id,
      TRAN_NO: this.tran_no,
      EMP_CODE: result.EMP_CODE,
      STATUS : 2
    }
   
      this._service.rejectres(dataToSend).subscribe(data1 => {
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
