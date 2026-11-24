import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ApprovedTravelExpensesComponent} from './approved-travel-expenses.component';

const routes: Routes = [
  {
    path: '',
    component: ApprovedTravelExpensesComponent,
    data: {
      title: 'Approved Travel Expenses',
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
export class ApprovedTravelExpensesRoutingModule { }
