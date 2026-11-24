import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { RoleDefinationComponent } from './role-defination.component';
import { RoleDefinatioRoutingModule } from './role-defination-routing.module';
import { SharedModule } from '../../../shared/shared.module';
import { UserDefinationService } from '../user-defination/user-defination.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { DataTablesModule } from "angular-datatables";
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { TreeviewModule } from 'ngx-treeview';
import { RoledataDropdown } from 'src/app/shared/Dropdown/roledataDropdown.service';
import { AgGridModule } from 'ag-grid-angular';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';



@NgModule({
  imports: [
    CommonModule,
    RoleDefinatioRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    TreeviewModule.forRoot(),
    FormsModule,
    NgSelectModule,
    DataTablesModule,  
    AgGridModule,
  ],
  declarations: [RoleDefinationComponent],
  providers: [UserDefinationService,
    RoledataDropdown,
    EmployeeRoleDropdownService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },]
})
export class RoleDefinationModule { }
