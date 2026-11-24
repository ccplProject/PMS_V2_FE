import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HodApproveBudgetDistributionComponent } from './hod-approve-budget-distribution.component';
import { HodApproveBudgetDistributionRoutingModule } from './hod-approve-budget-distribution-routing.module';



@NgModule({
  declarations: [HodApproveBudgetDistributionComponent],
  imports: [
    CommonModule,
    HodApproveBudgetDistributionRoutingModule
  ]
})
export class HodApproveBudgetDistributionModule { }
