import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentMasterComponent } from './document-master.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DocumentMasterRoutingModule } from './document-master-routing.module';
import { DocumentMasterService } from './document-master.service';
import { TranTypeDropdownService } from '../../../shared/Dropdown/TranTypedropdown.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';

import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

@NgModule({
  declarations: [DocumentMasterComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DocumentMasterRoutingModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule
  ],
  providers:[TranTypeDropdownService,
    EmployeeRoleDropdownService,
    DocumentMasterService]
})
export class DocumentMasterModule { }
