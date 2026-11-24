import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrintFormRoutingModule } from './print-form-routing.module';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { ApprovedService } from '../approved/approved.service';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PrintFormRoutingModule
    
  ],
  providers:[
    NewProposalService,
    ApprovedService
  ]
})
export class PrintFormModule { }
