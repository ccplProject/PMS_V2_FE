import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RejectFundingAgencyProposalComponent} from './reject-funding-agency-proposal.component';

const routes: Routes = [
  {
    path: '',
    component: RejectFundingAgencyProposalComponent,
    data: {
      title: 'Rejected From Funding Agency',
    icon: 'icon-home',
    caption: 'lorem ipsum dolor sit amet, consectetur adipisicing elit',
      status: true
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RejectFundingAgencyProposalRoutingModule { }
