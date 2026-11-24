import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ForwaredToFundingAgencyComponent } from './forwared-to-funding-agency.component';
import { ForwaredToFundingAgencyRoutingModule } from './forwared-to-funding-agency-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';

import { NgSelectModule } from '@ng-select/ng-select';

// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { AgGridModule } from 'ag-grid-angular';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ForwardtoApexBodiesService } from '../forwardto-apex-bodies/forwardto-apex-bodies.service';


@NgModule({
  declarations: [ForwaredToFundingAgencyComponent],
  imports: [
    CommonModule,
    ForwaredToFundingAgencyRoutingModule,
    CommonModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NewProposalModule,
    AgGridModule,
    NgbModule,
  ],
  exports: [ForwaredToFundingAgencyComponent],
  providers: [ForwardtoApexBodiesService,{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class ForwaredToFundingAgencyModule { }
