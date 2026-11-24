import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { RejectProposalChannelComponent } from './reject-proposal-channel.component';
const routes: Routes = [
  {
    path: '',
    component:  RejectProposalChannelComponent,
    data: {
      title: 'Reject Proposal Channel',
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
export class  RejectProposalChannelRoutingModule { }