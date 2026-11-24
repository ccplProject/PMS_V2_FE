import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AllownceMasterRoutingModule } from './allownce-master-routing.module';
import { AllownceMasterComponent } from './allownce-master/allownce-master.component';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { AgGridModule } from 'ag-grid-angular';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { NgSelectModule } from '@ng-select/ng-select';


@NgModule({
  declarations: [AllownceMasterComponent],
  imports: [
    CommonModule,
    AllownceMasterRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    DataTablesModule, PmsGridModule,
    NgSelectModule,
    AgGridModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class AllownceMasterModule { }
