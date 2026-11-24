import { ApprovedProposalComponent } from '../approved-proposal/approved-proposal.component';
import { ApprovedProposalRoutingModule } from './approved-proposal-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';

import { NgSelectModule } from '@ng-select/ng-select';


// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { AgGridModule } from 'ag-grid-angular';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


@NgModule({
  declarations: [ApprovedProposalComponent],
  imports: [
    CommonModule,
    ApprovedProposalRoutingModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NewProposalModule,
    AgGridModule,
    NgbModule,
  ],
    exports:[ApprovedProposalComponent], 

  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },

  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class ApprovedProposalModule { }
