import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import Swal from 'sweetalert2';
import { TranTypeDropdownService } from '../../../shared/Dropdown/TranTypedropdown.service';
import { DocumentMasterService } from './document-master.service';
import { interval, Subject, Subscription } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';


class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

interface DocumentMaster {
  CODE: number,
  NAME: string
}
@Component({
  selector: 'app-document-master',
  templateUrl: './document-master.component.html',
  styleUrls: ['./document-master.component.scss']
})
export class DocumentMasterComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Code", data: "CODE" },
    { title: "Tran Type", data: "mstDocFlowMaster.TRAN_TYPE" },
    { title: "Role Id", data: "mstDocFlowMasterRole.NAME" },
    { title: "Priority", data: "Priority" },
    { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 1 ? 'Active':'Inactive') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {

    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).DocumentMaster || [];


  // dtExportButtonOptions: any = {};
  dtExportButtonOptions: any = {};
  // dtElement: DataTableDirective;
  dtTrigger: Subject<any> = new Subject();
  mySubscription: Subscription
  page: number = 1;
  url = environment.base_url;

  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtOptions: DataTables.Settings = {};
  //filter variable
  filterData = {};
  // Created Form Group
  angForm: UntypedFormGroup;
  ngtran
  trantype
  Role
  ngRole
  ngPriority
  submitButton: boolean = true
  updateShow: boolean = false
  newbtnShow: boolean = false
  updateID
  tempRole
  DocumentMaster: DocumentMaster[];
  constructor(
    private fb: UntypedFormBuilder,
    private _tranService: TranTypeDropdownService,
    public _employeeRole: EmployeeRoleDropdownService,
    public _document: DocumentMasterService,
    private http: HttpClient,
    public router: Router,
  ) { }

  ngOnInit(): void {
    this.createForm()
    this._tranService.getTranTypeList().pipe(first()).subscribe((data) => {
      //
      this.trantype = data;
    });
    this._employeeRole.getEmployeeAccessRoleList().subscribe(data => {
      this.Role = data;
    });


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
            this.url + '/mast-document-flow-master',
            dataTableParameters
          ).subscribe(resp => {
            this.DocumentMaster = resp.data;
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
          title: 'Tran Type',
          data: 'TRAN_CODE',
        },
        {
          title: 'Role Id',
          data: 'ROLE_ID',
        },
        {
          title: 'Priority',
          data: 'Priority',
        },
        {
          title: 'Status',
          data: 'STATUS_CODE',
        },


      ],
      dom: 'Blrtip',
    };

  }

  createForm() {
    this.angForm = this.fb.group({
      TRAN_CODE: ['', [Validators.required]],
      ROLE_ID: ['', [Validators.required]],
      Priority: ['', [Validators.required]],
      STATUS_CODE: new UntypedFormControl('1'),

    });
  }

  counter(i: number) {
    return new Array(i);
  }


  getPriority(event) {
    this.ngPriority = event.$ngOptionLabel;
  }

  submit(event) {
    //
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        'TRAN_CODE': formVal.TRAN_CODE,
        'ROLE_ID': formVal.ROLE_ID,
        'Priority': Number(formVal.Priority),
        'STATUS_CODE': Number(formVal.STATUS_CODE),
        'USER_NAME': result.USERNAME,
      };
      this._document.postData(dataToSend).subscribe(
        (data1) => {
          Swal.fire("Success!", "Data Added Successfully !", "success");
          this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
            dtInstance.ajax.reload()
          });
          this.angForm.reset();
        },
        (error) => {
          if (error.error.statusCode == 500) {
            Swal.fire({
              title: "",
              text: "Server connection issue error code 500",
              icon: "error",
              confirmButtonColor: "#229954",
              confirmButtonText: "OK",
            });
          } else if (error.error.statusCode == 404) {
            Swal.fire({
              title: "",
              // text: "Work in progress",
              text: "Failed to load resource: the server responded with a status of 404 (Not Found)",
              icon: "info",
              // icon: "error",
              confirmButtonColor: "#229954",
              confirmButtonText: "OK",
            });
          }
          else {
            Swal.fire(error.error.error, error.error.message, 'error');
          }
        }
      );



    }
  }

  editClickHandler(CODE) {
    this.submitButton = false
    this.updateShow = true
    this.newbtnShow = true

    this._document.getFormData(CODE).subscribe(data => {

      // this.newbtnShow = true;
      this.updateID = data.CODE;

      this.ngtran = data.TRAN_CODE
      this.ngRole = data.ROLE_ID
      this.ngPriority = data.Priority
      this.angForm.patchValue({
        STATUS_CODE: data.STATUS_CODE.toString()
      })
    })
  }

  updateData() {
    let data = this.angForm.value;
    data['CODE'] = this.updateID;
    this.submitButton = true
    this.updateShow = false
    this.newbtnShow = false
    this._document.updateData(data).subscribe(() => {
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload()
      });
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.angForm.reset();
    })
  }

  cancel() {
    this.submitButton = true
    this.updateShow = false
    this.newbtnShow = false
    this.createForm()
    this.angForm.reset()
    this.ngPriority = null
    this.ngRole = null
    this.ngtran = null
    this.angForm = this.fb.group({
      TRAN_CODE: ['', [Validators.required]],
      ROLE_ID: ['', [Validators.required]],
      Priority: ['', [Validators.required]],
      STATUS_CODE: new UntypedFormControl('1'),

    });
  }
}
