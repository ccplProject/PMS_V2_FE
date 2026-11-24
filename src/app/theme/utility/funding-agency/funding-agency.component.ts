import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from '@angular/forms';
import Swal from 'sweetalert2';
import { RoleMasterService } from '../role-master/role-master.service';
import { Subject } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';

import { environment } from 'src/environments/environment';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';

class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

// For fetching values from backend
interface userdefination { }
@Component({
  selector: 'app-funding-agency',
  templateUrl: './funding-agency.component.html',
  styleUrls: ['./funding-agency.component.scss']
})
export class FundingAgencyComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Code", data: "CODE" },
    { title: "Name", data: "NAME" },
    { title: "Table", data: "table.NAME" }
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
  filterData = {};
  page: number = 1;
  RoleList: any;
  checked: boolean = true;
  ngPriority
  roleId: number;
  updateButton: boolean = false;
  addButton: boolean = true;
  url = environment.base_url;
  ngPrority: any
  Prorityname: any[]
  tables: any[]
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();
  // Store data from backend
  userdef: userdefination[];
  Role
  ngtablename: any
  constructor(private fb: UntypedFormBuilder,
    private _service: RoleMasterService,
    private http: HttpClient,
    public _employeeRole: EmployeeRoleDropdownService,

  ) {

  }

  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }

  ngOnInit(): void {
    this._employeeRole.getEmployeeAccessTableRoleList().subscribe(data => {
      this.tables = data;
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
            this.url + '/funding-agency/data',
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
          title: 'Table',
          data: 'data.table.NAME',
        }
      ],
      dom: 'Blrtip',
    };

    this.angForm = this.fb.group({
      NAME: ['', [Validators.required, Validators.pattern]],
      TABLE_CODE: ['', [Validators.required]],
      STATUS_CODE: new UntypedFormControl('1'),
    })

    this._employeeRole.getEmployeeRoleList().subscribe(data => {
      this.Role = data;
    });
  }


  submit() {

    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      NAME: formVal.NAME.toUpperCase(),
      TABLE_CODE: this.ngtablename
    }
    this._service.insertFA(dataToSend).subscribe(data => {
      Swal.fire('Success!', 'Funding Agency Added Successfully !', 'success');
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
    this._service.getFundingData(CODE).subscribe(data => {
      this.userId = data.CODE;
      this.ngtablename = data.TABLE_CODE
      this.angForm.patchValue({
        NAME: data.NAME,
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
      STATUS_CODE: data.STATUS_CODE
    })
    this.updateButton = true;
    this.addButton = false;
  }

  //Update Role master
  update() {
    //
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let object = this.angForm.value;
    object['CODE'] = this.userId;
    object['NAME'] = object.NAME.toUpperCase();
    object['TABLE_CODE'] = this.ngtablename;
    object['USER_NAME'] = result.USERNAME

    this._service.updateFundingData(object).subscribe(data => {
      Swal.fire('Success!', 'Data Updated Successfully !', 'success');
      this.updateButton = false;
      this.cancelButton = false;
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
