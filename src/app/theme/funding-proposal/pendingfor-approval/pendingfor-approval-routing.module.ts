import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PendingforApprovalComponent} from './pendingfor-approval.component';

const routes: Routes = [
  {
    path: '',
    component: PendingforApprovalComponent,
    data: {
      title: 'Pending For Approval',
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
export class PendingforApprovalRoutingModule { }
