import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

import { animate, style, transition, trigger } from '@angular/animations';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Angular Datatable Directive 
import { DataTableDirective } from 'angular-datatables';
// Service File For Handling CRUD Operation
import { UserDefinationService } from './user-defination.service';
// Used to Call API
import { HttpClient } from '@angular/common/http';
// static dropdown
import { Subscription } from 'rxjs';
import { first } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { RoledataDropdown } from '../../../shared/Dropdown/roledataDropdown.service';
import * as moment from 'moment';

// ag-grid
import { ColDef } from 'ag-grid-community';

import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { EmployeeRoleDropdownService } from "../../../shared/Dropdown/employeeRole-dropdown.service";
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';

// Handling datatable data
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}


@Component({
  selector: 'app-user-defination',
  templateUrl: './user-defination.component.html',
  styleUrls: ['./user-defination.component.scss']
})
export class UserDefinationComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Name", data: "NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Email", data: "EMAIL" },
    { title: "Contact", data: "CONTACT" },
    { title: "User Name", data: "USERNAME" },
    { title: "Status", render: data => (data.STATUS_CODE == 1 ? 'Active':'Inactive') }
  ];



  @ViewChild("autofocus") myInputField: ElementRef;//input field autofocus

  // For reloading angular datatable after CRUD operation
  dtExportButtonOptions: any = {};
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtElement1: DataTableDirective;
  dtTrigger: Subject<any> = new Subject();
  dtOptions: any = {};

  // Store data from backend
  userdef: any
  // Created Form Group
  angForm: UntypedFormGroup;
  angEditForm: UntypedFormGroup;

  Data: any;
  //variables for pagination
  page: number = 1;
  passenger: any;
  itemsPerPage = 10;
  totalItems: any;
  currentJustify = 'start';
  active = 1;
  activeKeep = 1;
  // Variables for search 
  filterObject: { name: string; type: string; }[];
  filter: any;
  filterForm: UntypedFormGroup;
  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  cancelShow: boolean = false;
  updateID: number = 0;
  url = environment.base_url;
  companyCode: any;
  schemeCode: any;

  //for search functionality
  filterData = {};
  //Title                       
  ROLE: any[];
  SUBROLE: any[];
  selectedOption = '3';
  isDisabled = true;

  timeLeft = 5;
  barnchData: any;
  userId: any;
  path = environment.base_url + '/'
  showAdd: boolean = true;
  showEdit: boolean = false;

  private dataSub: Subscription = null;
  selectedRoleName: string;
  // DATE VARIABLE
  maxDate: Date;
  minDate: Date;
  ngrole: any

  // Ag-grid variables
  gridApi;
  gridColumnApi;
  columnDefs;
  defaultColDef;
  sideBar;
  departmentname: any[];
  ngDepartment: any;
  // variable for validation of form
  formSubmitted = false;
  constructor(
    private fb: UntypedFormBuilder,
    private http: HttpClient,
    private userdefinationservice: UserDefinationService,
    private _role: RoledataDropdown,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _employeeRole: EmployeeRoleDropdownService,) {
    this.maxDate = new Date();
    this.minDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());


  }

  ngOnInit(): void {

    this._employeeRole.getEmployeeRoleList().subscribe(data => {
      this.ROLE = data;
    });
    this.createForm();

    // data table variable
    this.dtOptions = {
      pagingType: "full_numbers",
      pageLength: 5,
      dom: 'ftip'
    };

    this.dtTrigger.next(undefined);
    this.http
      .get(this.url + "/user-defination/load")
      .subscribe((data1) => {
        this.userdef = data1;

      });

    this.runTimer();

    this._DepartmentDropdown.getdepartmentList().pipe(first()).subscribe((data) => {
      this.departmentname = data;
    });
  }
  createForm() {

    this.angForm = this.fb.group({
      NAME: ['', [Validators.required, Validators.pattern]],
      DPT_CODE: ['', [Validators.required, Validators.pattern]],
      EMP_ROLE_CODE: ['', [Validators.required]],
      EMP_SUB_ROLE_CODE: [''],
      EMAIL: ['', [Validators.pattern]],
      CONTACT: ['', [Validators.required, Validators.pattern]],
      USERNAME: ['', [Validators.required, Validators.pattern]],
      PASSWORD: ['Admin@21', [Validators.pattern]],
      STATUS_CODE: new UntypedFormControl('1'),
    });
  }
  // Method to insert data into database through NestJS
  submit() {
    let date
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      NAME: formVal.NAME,
      DPT_CODE: this.ngDepartment,
      EMP_ROLE_CODE: formVal.EMP_ROLE_CODE,
      EMP_SUB_ROLE_CODE: formVal.EMP_SUB_ROLE_CODE,
      EMAIL: formVal.EMAIL,
      CONTACT: formVal.CONTACT,
      USERNAME: formVal.USERNAME,
      STATUS_CODE: Number(formVal.STATUS_CODE),
      PASSWORD: 'Admin@21',
      USER_NAME: result.USERNAME
    }
    this.userdefinationservice.postData(dataToSend).subscribe(data => {
      Swal.fire('Success!', 'Data Added Successfully !', 'success');
      // to reload after insertion of data
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload(null, false);
      }).catch(err => {
        console.error('DataTable reload error:', err);
      });

    }, (error) => {
      console.log(error)
    })
    //To clear form
    this.ngDepartment = null
    this.angForm.reset();
  }
  selectedRole: any
  //Method for append data into fields
  Password: boolean = false
  subRole: boolean = false
  editClickHandler(EMP_CODE) {
    this.Password = true
    this.updateShow = true;
    this.cancelShow = true;
    this.showButton = false;

    this.userdefinationservice.getFormData(EMP_CODE).subscribe(data => {

      let date


      let array = new Array;
      let selectedRoleName = '';
      let obj = new Array
      data.employee.forEach(ele => {
        array.push(ele.empRole)
      })
      this.selectedRoleName = selectedRoleName;
      let list = array;
      this.userId = data.EMP_CODE;
      list.forEach(element => {
        obj.push(element.CODE);
      })
      this.selectedRole = obj
      if (this.selectedRole[0] == 3) {
        this.subRole = true
        this._employeeRole.getEmployeeSubRoleList(this.selectedRole[0]).subscribe(data1 => {
          this.SUBROLE = data1;
          this.selectedsubRole = data.EMP_SUB_ROLE_CODE
        });
      } else {
        this.subRole = false
      }
      this.angForm.patchValue({
        'NAME': data.NAME,
        'DPT_CODE': data.DPT_CODE,
        'CONTACT': data.CONTACT,
        'EMAIL': data.EMAIL,
        'USERNAME': data.USERNAME,
        'STATUS_CODE': data.STATUS_CODE.toString()
      })
    })

  }

  selectedsubRole
  getcode(event) {
    this.selectedRole
    this.selectedsubRole = null
    if (event[0].value == 3) {
      this.subRole = true
      this._employeeRole.getEmployeeSubRoleList(event[0].value).subscribe(data => {
        this.SUBROLE = data;
      });

    } else {
      this.subRole = false
    }

  }

  //Method for update data 
  updateData() {
    let data = this.angForm.value;
    data['EMP_CODE'] = this.userId;
    data['roleId'] = data.ROLE
    data['PASSWORD'] = data.PASSWORD
    data['NAME'] = data.NAME.toUpperCase()
    this.userdefinationservice.updateData(data).subscribe(() => {
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.showButton = true;
      this.updateShow = false;
      this.cancelShow = false;
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload()
      });
      this.angForm.reset();
    })
  }

  //Method for delete data
  delClickHandler(id: number) {
    Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to delete narration data.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#229954',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this.userdefinationservice.deleteData(id).subscribe(data1 => {
          this.userdef = data1;
          Swal.fire(
            'Deleted!',
            'Your data has been deleted.',
            'success'
          )
        }), (error) => {
          console.log(error)
        }
        // to reload after delete of data
        this.rerender();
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

  ngAfterViewInit(): void {
    this.myInputField.nativeElement.focus();
    this.dtTrigger.next(undefined);

  }

  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
  }

  rerender(): void {

  }
  runTimer() {
    const timer = setInterval(() => {
      this.timeLeft -= 1;
      if (this.timeLeft === 0) {
        clearInterval(timer);
      }
    }, 1000);
  }
  reset() {
    this.angForm.reset();
    this.ngDepartment = null
  }

  cancel() {
    this.showButton = true;
    this.updateShow = false;
    this.cancelShow = false;
    this.reset()
  }

  saveEdit() {
    let data = this.angForm.value;
    data['EMP_CODE'] = this.userId;
    this.userdefinationservice.updateRoleBranch(data).subscribe(data => {
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.rerender();
    }, err => {
      Swal.fire(err.error.error, err.error.message, 'error');
    })
  }

  closeEditForm() {
    this.showAdd = true;
    this.showEdit = false;
  }

  checkUsername() {
    let name = this.angForm.controls['USERNAME'].value;
    this.userdefinationservice.getEmployee().subscribe(data => {
      data.forEach(ele => {
        if (ele.USERNAME == name) {
          Swal.fire('Info', 'This User Name is Already Exists', 'info');
          this.angForm.controls['USERNAME'].reset()
        }
      })
    })

  }

  checkname(event) {
    let data = this.angForm.controls['USERNAME'].value
    let str = data.length
    if (str == 10) {
      Swal.fire('Info', 'Maximum Limit Exceed', 'info')
    }
  }

  cancelData() {
    this.showButton = true
    this.updateShow = false
    this.cancelShow = false
    this.subRole = false
    this.angForm.reset()
  }
}
