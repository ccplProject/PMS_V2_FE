import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SchemeMasterRoutingModule } from './scheme-master-routing.module';
import { SchemeMasterComponent } from './scheme-master/scheme-master.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { AgGridModule } from 'ag-grid-angular';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { BankDetailsDropdownService } from 'src/app/shared/Dropdown/BankDetails.dropdown.service';

@NgModule({
  declarations: [SchemeMasterComponent],
  imports: [
    CommonModule,
    SchemeMasterRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    DataTablesModule, PmsGridModule,
    NgSelectModule,
    AgGridModule
  ],
  providers: [
    BankDetailsDropdownService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class SchemeMasterModule { }
