import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { HodPendingBudgetDistributionComponent } from './hod-pending-budget-distribution.component';
const routes: Routes = [
  {
    path: '',
    component:  HodPendingBudgetDistributionComponent,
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
export class  HodPendingBudgetDistributionRoutingModule { }