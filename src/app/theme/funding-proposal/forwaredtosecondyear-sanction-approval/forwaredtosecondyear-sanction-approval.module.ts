import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { ForwardtoApexBodiesService } from '../forwardto-apex-bodies/forwardto-apex-bodies.service';
import { SanctionApprovalService } from '../sanction-approval/sanction-approval.service';
import { ForwaredtosecondyearSanctionApprovalRoutingModule } from './forwaredtosecondyear-sanction-approval-routing.module';
import { ForwaredtosecondyearSanctionApprovalComponent } from './forwaredtosecondyear-sanction-approval.component';

@NgModule({
  declarations: [ForwaredtosecondyearSanctionApprovalComponent],
  imports: [
    CommonModule,
    ForwaredtosecondyearSanctionApprovalRoutingModule,
    DataTablesModule, PmsGridModule
  ],
  providers:[
    ForwardtoApexBodiesService,
    SanctionApprovalService
  ]
})
export class ForwaredtosecondyearSanctionApprovalModule { }

