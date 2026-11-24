import { environment } from 'src/environments/environment';
import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from '@angular/forms';
import Swal from 'sweetalert2';
import { DepartmentMasterService } from './department-master.service';
// import { RoleMasterService } from './role-master.service';
import { Subject } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';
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
  selector: 'app-department-master',
  templateUrl: './department-master.component.html',
  styleUrls: ['./department-master.component.scss']
})
export class DepartmentMasterComponent implements OnInit, AfterViewInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Code", data: "CODE" },
    { title: "Name", data: "NAME" }
  ];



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

  constructor(private fb: UntypedFormBuilder,
    private _service: DepartmentMasterService,
    private http: HttpClient
  ) { }

  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
  }

  ngOnInit(): void {

    // data table variable
    this.dtOptions = {
      pagingType: "full_numbers",
      pageLength: 5,
      dom: 'ftip'
    };

    this.dtTrigger.next(undefined);
    this.http
      .get(this.url + "/department/data")
      .subscribe((data1) => {
        this.RoleList = data1;
      });


    this.angForm = this.fb.group({
      NAME: ['', [Validators.required, Validators.pattern]],
      STATUS_CODE: new UntypedFormControl('1'),

    })


  }

  //submit data
  submit() {
    //
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      NAME: formVal.NAME.toUpperCase(),
      STATUS_CODE: 1,

    }
    this._service.insertData(dataToSend).subscribe(data => {
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      // this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
      //   dtInstance.ajax.reload()
      // });

      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
  dtInstance.ajax.reload(null, false); // <-- this is better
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
    this.angForm.controls['NAME'];
    this.updateButton = true
    this.addButton = false
    this._service.getFormData(CODE).subscribe(data => {
      if (CODE == 1 || CODE == 2 || CODE == 3 || CODE == 4) {
        this.addButton = false;
        this.updateButton = true;
        this.cancelButton = true;
      } else {
        this.addButton = false;
        this.updateButton = true;
        this.cancelButton = true;
      }
      console.log("data.Name", data.NAME)
      this.userId = data.CODE;
      this.angForm.patchValue({
        NAME: data.NAME,
        STATUS_CODE: data.STATUS_CODE.toString(),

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
    object['STATUS_CODE'] = Number(object.STATUS_CODE);
    object['USER_NAME'] = result.USERNAME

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
    //  this.ngSelect.focus();
    this.myInputField.nativeElement.focus();
    this.dtTrigger.next(undefined);
  }

  rerender(): void {

  }

}
