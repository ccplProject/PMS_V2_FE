import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { BudgetDistributionProcessComponent } from './budget-distribution-process.component';
const routes: Routes = [
  {
    path: '',
    component:  BudgetDistributionProcessComponent,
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
export class  BudgetDistributionProcessRoutingModule { }