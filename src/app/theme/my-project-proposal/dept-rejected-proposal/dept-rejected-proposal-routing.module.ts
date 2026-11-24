import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeptRejectedProposalComponent } from './dept-rejected-proposal.component';
const routes: Routes = [
  {
    path: '',
    component: DeptRejectedProposalComponent,
    data: {
      title: 'Rejected By Department',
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
export class DeptRejectedProposalRoutingModule { }