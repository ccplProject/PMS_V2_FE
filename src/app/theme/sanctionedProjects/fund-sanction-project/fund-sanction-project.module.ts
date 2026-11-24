import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FundSanctionProjectRoutingModule } from './fund-sanction-project-routing.module';
import { FundSanctionProjectComponent } from './fund-sanction-project.component';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { AgGridModule } from 'ag-grid-angular';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApprovedService } from '../../funding-proposal/approved/approved.service';

@NgModule({
  declarations: [FundSanctionProjectComponent],
  imports: [
    CommonModule,
    FundSanctionProjectRoutingModule,
    DataTablesModule, PmsGridModule,
    CommonModule,
    NgSelectModule,
    NewProposalModule,
    NgbModule,
  ],
  exports: [FundSanctionProjectComponent],
  // declarations: [ApprovedProposalComponent,BtnCellRenderer],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    ApprovedService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class FundSanctionProjectModule { }
