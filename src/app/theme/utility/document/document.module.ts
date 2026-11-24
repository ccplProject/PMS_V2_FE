import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

import { DocumentRoutingModule } from './document-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { AgGridModule } from 'ag-grid-angular';
import { DocumentComponent } from './document/document.component';


@NgModule({
  declarations: [ DocumentComponent],
  imports: [
    CommonModule,
    DocumentRoutingModule,
    FormsModule, ReactiveFormsModule,
    DataTablesModule, PmsGridModule,
    AgGridModule, 
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class DocumentModule { }
