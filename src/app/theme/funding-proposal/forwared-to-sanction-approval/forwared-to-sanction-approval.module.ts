import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ForwaredToSanctionApprovalComponent } from './forwared-to-sanction-approval.component';
import { ForwaredToSanctionApprovalRoutingModule } from './forwared-to-sanction-approval-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { ForwardtoApexBodiesService } from '../forwardto-apex-bodies/forwardto-apex-bodies.service';
import { SanctionApprovalService } from '../sanction-approval/sanction-approval.service';



@NgModule({
  declarations: [ForwaredToSanctionApprovalComponent],
  imports: [
    CommonModule,
    ForwaredToSanctionApprovalRoutingModule,
    DataTablesModule, PmsGridModule
  ],
  providers:[
    ForwardtoApexBodiesService,
    SanctionApprovalService
  ]
})
export class ForwaredToSanctionApprovalModule { }
