import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';

import { NgSelectModule } from '@ng-select/ng-select';


import { ApprovedProposalComponent } from './approved-proposal.component';
import {ApprovedProposalRoutingModule} from './approved-proposal-routing.module';
import {ApprovedProposalService} from './approved-proposal.service'

// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

import {NewProposalModule} from '../../my-project-proposal/new-proposal/new-proposal.module'
import { AgGridModule } from 'ag-grid-angular';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
@NgModule({
  imports: [
    CommonModule,
    NgSelectModule,
    ApprovedProposalRoutingModule,
    DataTablesModule, PmsGridModule,
    NewProposalModule,
    AgGridModule,
    NgbModule,

  ],
  exports:[ApprovedProposalComponent], 
  declarations: [ApprovedProposalComponent],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  ApprovedProposalService
],
schemas: [ CUSTOM_ELEMENTS_SCHEMA ,NO_ERRORS_SCHEMA]
})
export class ApprovedProposalModule { }
