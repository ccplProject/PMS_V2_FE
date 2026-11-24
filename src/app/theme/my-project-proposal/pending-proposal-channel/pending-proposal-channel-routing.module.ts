import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { PendingProposalChannelComponent } from './pending-proposal-channel.component';
const routes: Routes = [
  {
    path: '',
    component:  PendingProposalChannelComponent,
    data: {
      title: 'Pending For Channel Approval',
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
export class  PendingProposalChannelRoutingModule { }