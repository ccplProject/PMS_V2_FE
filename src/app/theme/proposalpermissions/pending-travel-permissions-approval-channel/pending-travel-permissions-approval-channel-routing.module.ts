import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingTravelPermissionsApprovalChannelComponent } from './pending-travel-permissions-approval-channel.component';

const routes: Routes = [
  {
    path: '',
    component: PendingTravelPermissionsApprovalChannelComponent,
    data: {
      title: 'Pending Travel Permissions Approval Channel',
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
export class PendingTravelPermissionsApprovalChannelRoutingModule { }
