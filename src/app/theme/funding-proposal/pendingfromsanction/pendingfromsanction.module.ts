import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingfromsanctionComponent } from './pendingfromsanction.component';
import { PendingfromsanctionRoutingModule } from './pendingfromsanction-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { ForwardtoApexBodiesService } from '../forwardto-apex-bodies/forwardto-apex-bodies.service';
import { SanctionApprovalService } from '../sanction-approval/sanction-approval.service';


@NgModule({
  declarations: [PendingfromsanctionComponent],
  imports: [
    CommonModule,
    DataTablesModule, PmsGridModule,
    PendingfromsanctionRoutingModule,
  ], 
  providers: [
    ForwardtoApexBodiesService,
    SanctionApprovalService
  ]
})
export class PendingfromsanctionModule { }
