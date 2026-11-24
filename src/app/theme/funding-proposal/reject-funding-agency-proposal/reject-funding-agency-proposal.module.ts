import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RejectFundingAgencyProposalComponent } from './reject-funding-agency-proposal.component';
import { RejectFundingAgencyProposalRoutingModule } from './reject-funding-agency-proposal-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';



@NgModule({
  declarations: [RejectFundingAgencyProposalComponent],
  imports: [
    CommonModule,
    RejectFundingAgencyProposalRoutingModule,
    DataTablesModule, PmsGridModule
  ]
})
export class RejectFundingAgencyProposalModule { }
