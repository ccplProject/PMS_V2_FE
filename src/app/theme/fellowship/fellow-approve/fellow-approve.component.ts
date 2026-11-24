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
import { FellowApproveService } from './fellow-approve.service'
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
import * as moment from 'moment';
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
  selector: 'app-fellow-approve',
  templateUrl: './fellow-approve.component.html',
  styleUrls: ['./fellow-approve.component.scss']
})
export class FellowApproveComponent implements OnInit {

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

  @Input() childMessage: string;
  myDiv: any;
  ProposalData: any;
  id: any;
  constructor(
    private http: HttpClient,
    public router: Router,
    private _service: FellowApproveService,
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
    public _SelectSubHeadDropdown: SelectSubHeadDropdownService,
    public _allowanceDropdown: allowanceDropdownService,
    private _newProposal: NewProposalService,
  ) {

    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
    this.editClickHandler(this.id)

    if (this.childMessage != undefined) {
      this.editClickHandler(this.childMessage);

      this.resetForm();
    }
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


    this._allowanceDropdown.getallowanceList().pipe(first()).subscribe((data) => {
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


  backButton: boolean = false
  // for navigate form to pending approval
  Back() {
    this.router.navigate(['/fellowship/applyForFellowship']);
  }
  BackChannel() {
    this.router.navigate(['/MyProjectProposal/deptApproval']);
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
      TOTAL_AMT: ["", [Validators.pattern, Validators.required]],
      ALLOWANCE: ["", [Validators.required]],
      TOTAL_PYMT: ["", [Validators.pattern, Validators.required]],
      Enter_Comment: ["", [Validators.pattern, Validators.required]]
    });
  }
  // Method to insert data into database through NestJS
  submit(event) {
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
        gridData: this.multigrid,
        totalPayment: this.totalPayment

      }
      Swal.fire('Success!', 'Success !', 'success');
      this._service.postData(dataToSend).subscribe(data1 => {
        Swal.fire('Success!', 'Data Added Successfully !', 'success');
        this.formSubmitted = false;
        this.router.navigate(['/fellowship/applyForFellowship']);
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
    //To clear form
    this.resetForm();
    this.ngduration = null
    this.ngallowance = null
    this.formSubmitted = false;
  }
  

  showChannel: boolean = false
  ChannelNAME
  imageObject1 = new Array();
  selectedImgArrayDetails1 = [];
  selectedImagePreview1: string = "";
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
  urlMap1: SafeResourceUrl
  griddata = [];
  editClickHandler(TRAN_NO) {

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.showButton = false;
    this.updateShow = true;
    this.newbtnShow = true;
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
      if (data.CHANNEL_APPROVAL_ALLOCATION == 1) {
        this.showButton = false
        this.backButton = true
        if (result.employee[0].empRole.APPROV_ACCESS == 1) {

          this._service.getChannelApproveData(TRAN_NO).subscribe(res => {

            if (res?.length != 0) {
              res.forEach(ele => {
                if (this.id == ele.TRAN_NO) {
                  this.channel.push(ele)
                  if (ele.STATUS_CODE == 1 && (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority == ele.Priority + 1)) {
                    this.ChannelNAME = result.employee[0].empRole.NAME
                    this.showChannel = true
                    this.showChannel1 = false
                    this.channelMessage = false
                  } else if (result.employee[0].empRole.mstDocFlowMasterRole[0].Priority <= 5) {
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
        if (data.STATUS_CODE == 1 || result.employee[0].empRole.CODE == 4) {
          this._service.getcheckBudget(TRAN_NO).subscribe(res => {
            if (res.length != 0) {
              this._service.getBudgetHeadI(TRAN_NO).subscribe(res => {
                this.receitno = res[0].RECEIPT_CODE_NUMBER
                this.paymentno = res[0].PAYMENT_CODE_NUMBER
                this.rpdate = res[0].DATE
              })
              this.showtable = false
              this.showtable1 = true
              this.backButton = false
              this.addBudegetButton = true
              this.backBudegetButton = true
              this.budgetData = res
            } else {

              this._service.getBudgetHeadI(TRAN_NO).subscribe(res => {
                if (res.length != 0) {
                  this.showtable = true
                  this.showtable1 = false
                  this.backButton = false
                  this.addBudegetButton = true
                  this.backBudegetButton = true
                  this.receitno = res[0].RECEIPT_CODE_NUMBER
                  this.paymentno = res[0].PAYMENT_CODE_NUMBER
                  this.rpdate = res[0].DATE
                  this._service.getBudget(TRAN_NO).subscribe(res => {
                    this._service.getBudgetHead(TRAN_NO).subscribe(bhead => {
                  
                      let budget = []
                      res.forEach(ele => {
                        bhead.forEach(ehead => {

                          if (ele.ITEM_HEAD_CODE == ehead.ITEM_HEAD_CODE) {

                            ele['BUDGET_HEAD'] = ehead.BUDGET_HEAD
                            this.budgetData.push(ele)
                          }
                        })
                      })
                    })
                  })
                } else {
                  this.backButton = true
                  this.addBudegetButton = false
                  this.backBudegetButton = false
                }
              })
            }

          })

        } else {
          this.backButton = true
          this.addBudegetButton = false
          this.backBudegetButton = false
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
      this.updateID = data.TRAN_NO;
      this.griddata = data.proposedBudget
      this.proposeDoc = data.proposalAttachment
      this.angForm.patchValue({
      
        'name': data.SHORT_NAME,
        'department': data.DEPT_CODE,
        'schemeName': data.SCHEME_CODE,
        'projectTitle': data.PROJECT_NAME,
        'fundAgency': data.AGENCY_CODE,
        'duration': data.PROJECT_PERIOD,
        'proposedAmt': data.TRAN_AMOUNT,

        'GRIDDATA': this.griddata,
      })
      this.selectedDuration = Number(data.PROJECT_PERIOD)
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
    this.getTotalPayment()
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
    this.getTotalPayment()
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

  editgrid1(id) {
    this.gridIndex = id;
    this.gridID = this.multigrid1[id].id;
    this.gridTrue = true;
    this.gridShowButton1 = false;
    this.gridUpdateShow1 = true;
    this.editbutton = true;
    this.angForm.patchValue({

      ALLOWANCE: this.multigrid1[id].ALLOWANCE,
      TOTAL_AMT: this.multigrid1[id].TOTAL_AMT,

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

  updategridData1() {
    let index = this.gridIndex;
    this.gridShowButton1 = false;
    this.gridUpdateShow1 = true;
    const formVal = this.angForm.value;
    var object = {

      ALLOWANCE: formVal.ALLOWANCE,
      TOTAL_AMT: formVal.TOTAL_AMT,

      id: this.gridID,
    };
    this.multigrid1[index] = object;
    this.resetgrid();
  }
  // method for delete data in grid
  delgrid(id) {
    this.multigrid.splice(id, 1);
  }

  // method for delete data in grid
  delgrid1(id) {
    this.multigrid1.splice(id, 1);
  }
  // method for reset  grid
  resetgrid() {
    this.angForm.controls["StartDate"].reset();
    this.angForm.controls["Enddate"].reset();
    this.angForm.controls["fellowship"].reset();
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
  approve() {
    Swal.fire("info", "Work in progress!!", "info");
  }
  reject() {
    Swal.fire("info", "Work in progress!!", "info");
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
    if (this.multigrid1.length != 0) {
      this.multigrid1.forEach(element => {
        this.totalPayment = this.totalPayment + Number(element.TOTAL_AMT)
      });
    }
    if (this.multigrid.length != 0) {
      this.multigrid.forEach(element => {
        this.totalPayment = this.totalPayment + Number(element.fellowship)
      })
    }
  }
}
