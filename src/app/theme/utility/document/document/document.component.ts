import { Component, OnInit } from '@angular/core';
import { ElementRef, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { DocumentService } from './document.service';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

interface userdefination { }

@Component({
  selector: 'app-document',
  templateUrl: './document.component.html',
  styleUrls: ['./document.component.scss']
})
export class DocumentComponent implements OnInit {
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

  constructor(private fb: UntypedFormBuilder, private http: HttpClient, private _service: DocumentService,) { }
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
      .get(this.url + "/document/data")
      .subscribe((data1) => {
        this.RoleList = data1;

      });

    this.angForm = this.fb.group({
      NAME: ['', [Validators.required, Validators.pattern]],
    })
  }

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
    this.addButton = false
    this.cancelButton = true
    this._service.getFormData(CODE).subscribe(data => {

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
  update() {
    //
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let object = this.angForm.value;
    object['CODE'] = this.userId;
    object['NAME'] = object.NAME.toUpperCase();
   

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
    
  }
}
