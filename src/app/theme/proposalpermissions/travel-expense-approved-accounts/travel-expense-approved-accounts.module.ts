import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TravelExpenseApprovedAccountsComponent } from './travel-expense-approved-accounts.component';
import { TravelExpenseApprovedAccountsRoutingModule } from './travel-expense-approved-accounts-routing.module';



@NgModule({
  declarations: [TravelExpenseApprovedAccountsComponent],
  imports: [
    CommonModule,
    TravelExpenseApprovedAccountsRoutingModule
  ]
})
export class TravelExpenseApprovedAccountsModule { }
