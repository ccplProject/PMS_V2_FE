
import { environment } from 'src/environments/environment';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from '@angular/forms';
import Swal from 'sweetalert2';
import { SchemeMasterService } from './scheme-master.service';
// import { RoleMasterService } from './role-master.service';
import { Subject } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
import { BankDetailsDropdownService } from 'src/app/shared/Dropdown/BankDetails.dropdown.service';
class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

// For fetching values from backend
interface userdefination { }
@Component({
  selector: 'app-scheme-master',
  templateUrl: './scheme-master.component.html',
  styleUrls: ['./scheme-master.component.scss']
})
export class SchemeMasterComponent implements OnInit {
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
  // ---- Default cashbook budget head per item type (kept outside angForm so scheme add/update payload is unchanged) ----
  recurringHead: string | null = null;
  nonRecurringHead: string | null = null;
  budgetHeads: { label: string; value: any }[] = [];
  private headConfigRows: any[] = [];

  constructor(private fb: UntypedFormBuilder,
    private _service: SchemeMasterService,
    private http: HttpClient,
    private bank: BankDetailsDropdownService) { }

  private loadHeadConfig(done?: () => void): void {
    this.http.get<any[]>(this.url + '/budget-head/schemeBudgetHeads').subscribe({
      next: rows => { this.headConfigRows = rows || []; if (done) done(); },
      error: () => { this.headConfigRows = []; if (done) done(); }
    });
  }

  private fillHeadConfig(schemeCode: number): void {
    const find = (t: string) => this.headConfigRows.find(r => Number(r.SCHEME_CODE) === Number(schemeCode) && r.ITEM_TYPE === t);
    this.recurringHead = find('Recurring')?.BUDGET_HEAD || null;
    this.nonRecurringHead = find('Non Recurring')?.BUDGET_HEAD || null;
  }

  /** Saves (or removes, when cleared) the Recurring / Non Recurring default head of a scheme. */
  private saveHeadConfig(schemeCode: number): void {
    if (!schemeCode) return;
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const items: [string, string | null][] = [['Recurring', this.recurringHead], ['Non Recurring', this.nonRecurringHead]];
    items.forEach(([type, head]) => {
      const existing = this.headConfigRows.find(r => Number(r.SCHEME_CODE) === Number(schemeCode) && r.ITEM_TYPE === type);
      if (head) {
        const opt = this.budgetHeads.find(h => h.label === head);
        this.http.post(this.url + '/budget-head/schemeBudgetHead', {
          SCHEME_CODE: schemeCode, ITEM_TYPE: type, BUDGET_HEAD: head, GL_ACNO: opt?.value ?? null, USER_NAME: user?.USERNAME
        }).subscribe({ error: () => Swal.fire('Warning!', 'Budget head for ' + type + ' could not be saved', 'warning') });
      } else if (existing) {
        this.http.post(this.url + '/budget-head/schemeBudgetHead/delete', { CODE: existing.CODE }).subscribe();
      }
    });
  }

  private clearHeadConfig(): void {
    this.recurringHead = null;
    this.nonRecurringHead = null;
  }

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
      .get(this.url + "/scheme/data")
      .subscribe((data1) => {
        this.RoleList = data1;

      });

    this.angForm = this.fb.group({
      NAME: ['', [Validators.required, Validators.pattern]],
      STATUS_CODE: new UntypedFormControl('1'),

    })

    this.loadHeadConfig();
    this.bank.getpaymentDetailsList().subscribe({
      next: d => this.budgetHeads = this.withStandardHeads(d || []),
      error: () => this.budgetHeads = this.withStandardHeads([])
    });

  }

  // keep the two standard heads selectable even if the payment-code service is down
  private withStandardHeads(list: any[]): any[] {
    const out = [...list];
    [{ label: 'A.2.P.51', value: 101006905 }, { label: 'B.2.P.106', value: 101006906 }].forEach(h => {
      if (!out.some(x => String(x.label).trim().toUpperCase() === h.label)) out.unshift(h);
    });
    return out;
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
      // default budget heads for the new scheme (only when the admin selected any)
      if (this.recurringHead || this.nonRecurringHead) {
        const newCode = Number(data?.identifiers?.[0]?.CODE);
        if (newCode) {
          this.saveHeadConfig(newCode);
        } else {
          this.http.get<any[]>(this.url + '/scheme/allScheme').subscribe(list => {
            const m = (list || []).find(s => String(s.NAME).toUpperCase() === dataToSend.NAME);
            if (m) this.saveHeadConfig(m.CODE);
          });
        }
      }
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
      this.userId = data.CODE;
      this.angForm.patchValue({
        NAME: data.NAME

      })
      this.loadHeadConfig(() => this.fillHeadConfig(data.CODE));

    })
  }
  cancel() {
    this.addButton = true
    this.updateButton = false
    this.cancelButton = false
    this.angForm.controls['NAME'].reset()
    this.angForm.controls['NAME'].enable()
    this.clearHeadConfig()
    this.loadHeadConfig()
  }
  //edit Role
  editRole(data: any) {
    this.roleId = data.id;
    this.angForm.patchValue({
      NAME: data.NAME,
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


    const schemeCodeForHeads = Number(this.userId);
    this._service.updateRoleData(object).subscribe(data => {
      this.saveHeadConfig(schemeCodeForHeads);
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
