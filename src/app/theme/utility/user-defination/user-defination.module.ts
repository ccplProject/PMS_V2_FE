import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserDefinationComponent } from './user-defination.component';
import { UserDefinationRoutingModule } from './user-defination-routing.module';
import { SharedModule } from '../../../shared/shared.module'; 
import { UserDefinationService } from './user-defination.service'
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { RoledataDropdown } from '../../../shared/Dropdown/roledataDropdown.service';
import { AgGridModule } from 'ag-grid-angular';
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { EmployeeRoleDropdownService } from "../../../shared/Dropdown/employeeRole-dropdown.service";

@NgModule({
  imports: [
    CommonModule,
    UserDefinationRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    DataTablesModule, PmsGridModule,
    NgSelectModule,
    BsDatepickerModule.forRoot(),

  ],
  
  exports:[UserDefinationComponent],
  declarations: [UserDefinationComponent],
  providers:[
     UserDefinationService,
    RoledataDropdown,
    DepartmentDropdownService,
    EmployeeRoleDropdownService,
     {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },],
    schemas:[CUSTOM_ELEMENTS_SCHEMA,NO_ERRORS_SCHEMA]
})
export class UserDefinationModule { }
