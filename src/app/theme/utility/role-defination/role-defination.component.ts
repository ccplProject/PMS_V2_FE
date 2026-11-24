import { Component, OnInit, ViewChild } from '@angular/core';
import {
  TreeviewItem, TreeviewConfig, TreeviewHelper, TreeviewComponent,
  TreeviewEventParser, OrderDownlineTreeviewEventParser, DownlineTreeviewItem
} from 'ngx-treeview'; import { RoleDefinationService } from './role-defination.service';
import { isNil, remove, reverse } from 'lodash';
import { UserDefinationService } from '../user-defination/user-defination.service';
import { Subject } from 'rxjs';
import Swal from 'sweetalert2';
import { RoledataDropdown } from 'src/app/shared/Dropdown/roledataDropdown.service';
import { first } from 'rxjs/operators';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DataTableDirective } from 'angular-datatables';
import { environment } from 'src/environments/environment';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
// Handling datatable data
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

@Component({
  selector: 'app-role-defination',
  templateUrl: './role-defination.component.html',
  styleUrls: ['./role-defination.component.scss'],
  providers: [
    { provide: TreeviewEventParser, useClass: OrderDownlineTreeviewEventParser },
  ]
})
export class RoleDefinationComponent implements OnInit {
  @ViewChild(TreeviewComponent, { static: false }) treeviewComponent: TreeviewComponent;
  url = environment.base_url;
  // For reloading angular datatable after CRUD operation
  @ViewChild(DataTableDirective, { static: false })
  dtElement: DataTableDirective;
  dtOptions: DataTables.Settings = {};

  dtTrigger: Subject<any> = new Subject();
  dtExportButtonOptions: any = {};
  timeLeft = 5;
  //for search functionality
  filterData = {};
  rows: string[];
  dropdownEnabled = true;
  items: TreeviewItem[];
  values: number[];
  RoleData: any;
  config = TreeviewConfig.create({
    hasAllCheckBox: true,
    hasFilter: true,
    hasCollapseExpand: true,
    decoupleChildFromParent: false,
    maxHeight: 400
  });

  selectedRole = null;
  selectedValues = new Array();
  RolePermission
  roleID: string;
  ROLE: any;
  RoleResult: any;
  role: any
  // Created Form Group
  angForm: UntypedFormGroup;

  //variables for pagination
  page: number = 1;
  datatableElement: any;

  constructor(
    private _service: RoleDefinationService,
    private fb: UntypedFormBuilder,
    private _roleServices: UserDefinationService,
    private _role: RoledataDropdown,
    public _employeeRole: EmployeeRoleDropdownService,
    private http: HttpClient) {
    this._employeeRole.getEmployeeRoleList().subscribe(data => {
      this.ROLE = data;
    });



  }

  ngOnInit(): void {
    this.createForm()


    this.items = this._service.getBooks();


    // data table variable


    this.dtOptions = {
      pagingType: "full_numbers",
      pageLength: 5,
      dom: 'ftip'
    };

    this.dtTrigger.next(undefined);
    this.http
      .get(this.url + "/user-defination/master/permission")
      .subscribe((data1) => {
        this.RolePermission = data1;
      });
  }

  rerender(): void {

  }
  updateid
  editClickHandler(id) {
    this.addButton = false
    this.updateButton = true
    this.cancelButton = true
    let newtree = this._service.getBooks();
    this._service.getFormData(id).subscribe(data => {
      //
      this.updateid = data.id

      this.selectedRole = data.roleID
      let menu = data.Menus.toString().split(",");
      let x: any
      let y: any

      for (x = 0; x < newtree.length; x++) {
        if (newtree[x].children != undefined) {
          if (menu.find(data1 => data1 == newtree[x].value)) {
            newtree[x].checked = true
            for (y = 0; y < newtree[x]['internalChildren'].length; y++) {
              if (menu.find(data1 => data1 == newtree[x]['internalChildren'][y].value)) {
                newtree[x]['internalChildren'][y].checked = true
              }
            }
          }
        } else {
          if (menu.find(data1 => data1 == newtree[x].value)) {
            newtree[x].checked = true
          }
        }
      }
      this.items = newtree
    })

  }
  createForm() {

    this.angForm = this.fb.group({

      ROLE: ['', [Validators.required]]

    });
  }
  onFilterChange(value: string): void {

  }

  onSelectedChange(downlineItems: DownlineTreeviewItem[]): void {
    //
    this.rows = [];
    let parent1 = new Array();
    let child = [];
    downlineItems.forEach(downlineItem => {
      const item = downlineItem.item;
      const value = item.value;
      parent1.push(item.value);
      const texts = [item.text];
      let parent = downlineItem.parent;
      while (!isNil(parent)) {
        texts.push(parent.item.text);
        parent1.push(parent.item.value);
        parent = parent.parent;
      }
      const reverseTexts = reverse(texts);
      const row = `${reverseTexts.join(' -> ')} : ${value}`;
      this.rows.push(row);


    });
    this.selectedValues = parent1;
  }


  //Submit Role menu Details
  submit() {
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let uniqueChars = [];
    this.selectedValues.forEach((c) => {
      if (!uniqueChars.includes(c)) {
        uniqueChars.push(c);
      }
    });
    if (this.roleID != '' && this.selectedValues.length != 0) {
      let roleObject = {
        "roleID": this.selectedRole,
        "Menus": uniqueChars.toString(),
        "USER_NAME": result.USER_NAME

      }
      this._service.addNewRoleHasPermission(roleObject).subscribe(data => {
        Swal.fire('Success!', 'Data Added Successfully !', 'success');
        this.angForm.reset();
      }, err => {
        Swal.fire('Error!', 'This Role Already Exists !', 'error');
        this.angForm.reset();
      })
    } else {
      alert('please select All requied data')
    }
  }

  addButton: boolean = true
  updateButton: boolean = false
  cancelButton: boolean = false
  cancel() {
    this.angForm.reset();
    this.addButton = true
    this.updateButton = false
    this.cancelButton = false
  }

  update() {
    this.addButton = true
    this.updateButton = false
    this.cancelButton = false
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let uniqueChars = [];
    this.selectedValues.forEach((c) => {
      if (!uniqueChars.includes(c)) {
        uniqueChars.push(c);
      }
    });
    if (this.roleID != '' && this.selectedValues.length != 0) {
      let roleObject = {
        "id": this.updateid,
        "roleID": this.selectedRole,
        "Menus": uniqueChars.toString(),

      }
      this._service.updateNewRoleHasPermission(roleObject).subscribe(data => {
        Swal.fire('Success!', 'Data Update Successfully !', 'success');
        this.angForm.reset();
      }, err => {
        Swal.fire('Error!', 'This Role Already Exists !', 'error');
        this.angForm.reset();
      })
    } else {
      alert('please select All requied data')
    }
  }

}
