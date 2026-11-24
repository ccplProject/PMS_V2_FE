import { Component, OnInit } from '@angular/core';
import { ElementRef, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, FormControl } from '@angular/forms';
import { Subject, Subscription } from 'rxjs';
import { ModeOfTravelService } from './mode-of-travel.service';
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
interface Purchase {
  CODE: number,
  NAME: string
}
interface userdefination { }

@Component({
  selector: 'app-mode-of-travel',
  templateUrl: './mode-of-travel.component.html',
  styleUrls: ['./mode-of-travel.component.scss']
})
export class ModeOfTravelComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Code", data: "CODE" },
    { title: "Name", data: "NAME" }
  ];




  // Created Form Group
  angForm: UntypedFormGroup;
  updateButton: boolean = false;
  cancelButton: boolean = false;
  addButton: boolean = true;
  purchase: Purchase[];
  dtExportButtonOptions: any = {};
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtElement1: DataTableDirective;
  dtTrigger: Subject<any> = new Subject();

  mySubscription: Subscription
  page: number = 1;
  dtOptions: any = {};
  filterData = {};
  ngName: any

  @ViewChild("autofocus") myInputField: ElementRef;//input field autofocus

  timeLeft = 5;
  userId
  //for search functionality
  //variables for pagination
  RoleList: any;
  checked: boolean = true;
  ngPriority
  roleId: number;
  url = environment.base_url;
  ngPrority: any
  Prorityname: any[]
  @ViewChild(DataTableDirective, { static: false })
  datatableElement!: DataTableDirective;
  // Store data from backend
  userdef: userdefination[];
  Role

  // Store data from backend
  constructor(private fb: UntypedFormBuilder,
    private _ModeOfTravelService: ModeOfTravelService,
    private http: HttpClient,
  ) { }



  ngOnInit(): void {

    // data table variable
    this.dtOptions = {
      pagingType: "full_numbers",
      pageLength: 5,
      dom: 'ftip'
    };

    this.dtTrigger.next(undefined);
    this.http
      .get(this.url + "/travel-modes/data")
      .subscribe((data1) => {
        this.RoleList = data1;

      });

    this.angForm = this.fb.group({
      NAME: ['', [Validators.required, Validators.pattern]],

    })
  }
  formname: any = null
  submit() {
    //
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    const formVal = this.angForm.value;
    const dataToSend = {
      NAME: formVal.NAME.toUpperCase(),
      STATUS_CODE: 1,

    }
    this._ModeOfTravelService.insertData(dataToSend).subscribe(data => {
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

  editClickHandler(CODE) {
    this.updateButton = true
    this.addButton = false
    this.cancelButton = true
    this._ModeOfTravelService.getFormData(CODE).subscribe(data => {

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

  update() {
    //
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let object = this.angForm.value;
    object['CODE'] = this.userId;
    object['NAME'] = object.NAME.toUpperCase();


    this._ModeOfTravelService.updateRoleData(object).subscribe(data => {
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
