import { Component, OnInit } from '@angular/core';
import { ElementRef, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { SubHeadMasterService } from './sub-head-master.service';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { NewProposalService } from '../../../my-project-proposal/new-proposal/new-proposal.service'
import Swal from 'sweetalert2';
import { first } from 'rxjs/operators';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
interface userdefination { }
@Component({
  selector: 'app-sub-head-master',
  templateUrl: './sub-head-master.component.html',
  styleUrls: ['./sub-head-master.component.scss']
})

export class SubHeadMasterComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Code", data: "CODE" },
    { title: "Name", data: "NAME" },
    { title: "Head", data: "itemHead.NAME" }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {

    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).RoleList || [];


  @ViewChild("autofocus") myInputField: ElementRef;//input field autofocus
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  angForm: UntypedFormGroup;
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  userId
  //for search functionality
  filterData = {};
  //variables for pagination
  page: number = 1;
  RoleList: any;
  checked: boolean = true;
  ngPriority
  priority
  roleId: number;
  updateButton: boolean = false;
  addButton: boolean = true;
  url = environment.base_url;
  ngPrority: any
  Prorityname: any[]
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();
  // Store data from backend
  userdef: userdefination[];
  Role
  selectHead: any[]
  ngselectHead: any = null
  constructor(private fb: UntypedFormBuilder,
    private http: HttpClient,
    private _service: SubHeadMasterService,
    private _newProposal: NewProposalService,
  ) {

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    this.priority = result.employee[0].empRole.mstDocFlowMasterRole[0].ROLE_ID

  }
  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
  }
  ngOnInit(): void {
if(this.priority ==4){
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

      });
      this.http
        .post<DataTableResponse>(
          this.url + '/item-sub-head/data',
          dataTableParameters
        ).subscribe(resp => {
          this.RoleList = resp.data;
          callback({
            recordsTotal: resp.recordsTotal,
            recordsFiltered: resp.recordsTotal,
            data: []
          });
        });
    },
    columns: [
     
      {
        title: 'Code',
        data: 'CODE',
      },
      {
        title: 'Name',
        data: 'NAME',
      },
      {
        title: 'Head Name',
        data: 'HEAD_ID',
      },

    ],
    dom: 'Blrtip',
  };
} else{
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

      });
      this.http
        .post<DataTableResponse>(
          this.url + '/item-sub-head/data',
          dataTableParameters
        ).subscribe(resp => {
          this.RoleList = resp.data;
          callback({
            recordsTotal: resp.recordsTotal,
            recordsFiltered: resp.recordsTotal,
            data: []
          });
        });
    },
    columns: [
      {
        title: 'Action',

      },
      {
        title: 'Code',
        data: 'CODE',
      },
      {
        title: 'Name',
        data: 'NAME',
      },
      {
        title: 'Head Name',
        data: 'HEAD_ID',
      },

    ],
    dom: 'Blrtip',
  };
}


    this.angForm = this.fb.group({
      NAME: ['', [Validators.required, Validators.pattern]],
      HEAD_ID: ['', [Validators.required]],
    })

    this._newProposal.getData().pipe(first()).subscribe((data) => {
      this.selectHead = data;
    });
  }
  submit() {
     let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      NAME: formVal.NAME.toUpperCase(),
      STATUS_CODE: 1,

      HEAD_ID: formVal.HEAD_ID,
      USER_NAME: result.USERNAME,
    }
    this._service.insertData(dataToSend).subscribe(data => {
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload()
      });
      this.angForm.controls['NAME'].reset()
      this.cancel()

    }, err => {
      Swal.fire(err.error.error, err.error.message, 'error');
      this.angForm.reset();
    })
  }

  cancelButton: boolean = false
  editClickHandler(CODE) {
    this.updateButton = true
    this.cancelButton = true
    this.addButton = false
    this._service.getFormData(CODE).subscribe(data => {

      this.userId = data.CODE;
      this.ngselectHead = data.HEAD_ID
      this.angForm.patchValue({
        NAME: data.NAME,
        STATUS_CODE: data.STATUS_CODE.toString(),
        HEAD_ID: this.ngselectHead
      
      })

    })
  }
  cancel() {
    this.addButton = true
    this.updateButton = false
    this.cancelButton = false
    this.angForm.controls['NAME'].reset()
    this.angForm.controls['NAME'].enable()
  }
  //edit Role
  editRole(data: any) {
    this.roleId = data.id;
    this.angForm.patchValue({
      NAME: data.NAME,
      STATUS_CODE: data.STATUS_CODE,
      HEAD_ID: data.HEAD_ID
    })
    this.updateButton = true;
    this.addButton = false;
  }
  update() {
     let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let object = this.angForm.value;
    object['CODE'] = this.userId;
    object['NAME'] = object.NAME.toUpperCase();
 
    object['HEAD_ID'] = this.ngselectHead
    this._service.updateRoleData(object).subscribe(data => {
      Swal.fire('Success!', 'Data Updated Successfully !', 'success');
      this.updateButton = false;
      this.addButton = true;
      this.angForm.reset();
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload()
      });

      this.cancel()
    }, err => {
      Swal.fire(err.error.error, err.error.message, 'error');
      this.angForm.reset()
    })
  }


  ngAfterViewInit(): void {
    this.myInputField.nativeElement.focus();
    this.dtTrigger.next(undefined);
  }

  rerender(): void {
     this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.destroy();
      this.dtTrigger.next(undefined);
    });
  }


}
