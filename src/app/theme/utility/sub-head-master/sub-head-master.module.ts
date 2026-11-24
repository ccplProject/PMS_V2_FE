import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SubHeadMasterRoutingModule } from './sub-head-master-routing.module';
import { SubHeadMasterComponent } from './sub-head-master/sub-head-master.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { NewProposalService} from '../../my-project-proposal/new-proposal/new-proposal.service'

@NgModule({
  declarations: [ SubHeadMasterComponent],
  imports: [
    CommonModule,
    SubHeadMasterRoutingModule,
    DataTablesModule, PmsGridModule,
    FormsModule, ReactiveFormsModule,
    NgSelectModule 
  ],
  providers:[NewProposalService],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class SubHeadMasterModule { }
