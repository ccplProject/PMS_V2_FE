import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DepartmentMasterRoutingModule } from './department-master-routing.module';
import { DepartmentMasterComponent } from './department-master/department-master.component';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { AgGridModule } from 'ag-grid-angular';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { NgSelectModule } from '@ng-select/ng-select';


@NgModule({
  declarations: [DepartmentMasterComponent],
  imports: [
    CommonModule,
    DepartmentMasterRoutingModule,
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
export class DepartmentMasterModule { }
