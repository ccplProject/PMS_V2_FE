import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApprovedTravelExpensesComponent } from './approved-travel-expenses.component';
import { ApprovedTravelExpensesRoutingModule } from './approved-travel-expenses-routing.module';



@NgModule({
  declarations: [ApprovedTravelExpensesComponent],
  imports: [
    CommonModule,
    ApprovedTravelExpensesRoutingModule
  ]
})
export class ApprovedTravelExpensesModule { }
