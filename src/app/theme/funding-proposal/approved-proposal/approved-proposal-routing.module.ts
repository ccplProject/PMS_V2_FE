import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ApprovedProposalComponent } from './approved-proposal.component';

const routes: Routes = [
  {
    path: '',
    component: ApprovedProposalComponent,
    data: {
      title: 'Approved Proposal',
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
export class ApprovedProposalRoutingModule { }
