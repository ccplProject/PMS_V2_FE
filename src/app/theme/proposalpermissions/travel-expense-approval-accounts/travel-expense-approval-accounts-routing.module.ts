import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TravelExpenseApprovalAccountsComponent } from './travel-expense-approval-accounts.component';

const routes: Routes = [
  {
    path: '',
    component: TravelExpenseApprovalAccountsComponent,
    data: {
      title: 'Travel Expense Approval Accounts',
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
export class TravelExpenseApprovalAccountsRoutingModule { }
