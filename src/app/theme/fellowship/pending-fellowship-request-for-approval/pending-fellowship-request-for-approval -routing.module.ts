import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingFellowshipRequestForApprovalComponent } from './pending-fellowship-request-for-approval.component';

const routes: Routes = [
  {
    path: '',
    component: PendingFellowshipRequestForApprovalComponent,
    data: {
      title: 'Pending Fellowship Permission',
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
export class PendingFellowshipRequestForApprovalRoutingModule { }
