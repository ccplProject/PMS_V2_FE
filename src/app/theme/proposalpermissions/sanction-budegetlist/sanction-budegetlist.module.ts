import { InrPipe } from '../../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SanctionBudegetlistRoutingModule } from './sanction-budegetlist-routing.module';
import { SanctionBudegetlistComponent } from './sanction-budegetlist.component'
import { DataTablesModule } from 'angular-datatables';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';

@NgModule({
  declarations: [SanctionBudegetlistComponent],
  imports: [
    InrPipe,
    CommonModule,
    SanctionBudegetlistRoutingModule,
    DataTablesModule
  ],
  providers: [NewProposalService]
})
export class SanctionBudegetlistModule { }
