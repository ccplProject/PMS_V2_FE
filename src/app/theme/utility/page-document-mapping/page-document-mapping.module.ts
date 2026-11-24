import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageDocumentMappingComponent } from './page-document-mapping.component';
import { PageDocumentMappingRoutingModule } from './page-document-mapping-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranTypeDropdownService } from '../../../shared/Dropdown/TranTypedropdown.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { PageDocMappingService } from './page-document-mapping-master.service';


@NgModule({
  declarations: [PageDocumentMappingComponent],
  imports: [
    CommonModule,
    PageDocumentMappingRoutingModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule
  ],
  providers:[TranTypeDropdownService,
    EmployeeRoleDropdownService,
    DocumentDropdownService,
    PageDocMappingService]
})
export class PageDocumentMappingModule { }
