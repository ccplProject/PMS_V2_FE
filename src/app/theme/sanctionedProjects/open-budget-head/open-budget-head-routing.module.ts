import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { OpenBudgetHeadComponent } from './open-budget-head.component';
const routes: Routes = [
  {
    path: '',
    component:  OpenBudgetHeadComponent,
    data: {
      title: 'Open Budget Head',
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
export class  OpenBudgetHeadRoutingModule { }