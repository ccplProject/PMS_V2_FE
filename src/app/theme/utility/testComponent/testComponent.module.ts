import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { testComponentComponent } from './testComponent.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { testComponentRoutingModule } from './testComponent-routing.module';
import { testComponentService } from './testComponent.service';
import { TranTypeDropdownService } from '../../../shared/Dropdown/TranTypedropdown.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';

import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

@NgModule({
  declarations: [testComponentComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    testComponentRoutingModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule
  ],
  providers: [TranTypeDropdownService,EmployeeRoleDropdownService,
    testComponentService]
})
export class testComponentModule { }
