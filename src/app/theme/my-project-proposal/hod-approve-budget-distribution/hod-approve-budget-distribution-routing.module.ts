import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { HodApproveBudgetDistributionComponent } from './hod-approve-budget-distribution.component';
const routes: Routes = [
  {
    path: '',
    component:  HodApproveBudgetDistributionComponent,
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
export class  HodApproveBudgetDistributionRoutingModule { }