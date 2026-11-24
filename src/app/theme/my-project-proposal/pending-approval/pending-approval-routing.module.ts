import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { PendingApprovalComponent } from './pending-approval.component';
const routes: Routes = [
  {
    path: '',
    component:  PendingApprovalComponent,
    data: {
      title: 'Pending Approval',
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
export class  PendingApprovalRoutingModule { }