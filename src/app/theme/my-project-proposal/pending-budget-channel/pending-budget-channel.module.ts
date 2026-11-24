import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingBudgetChannelComponent } from './pending-budget-channel.component';
import { PendingBudgetChannelRoutingModule } from './pending-budget-channel-routing.module';



@NgModule({
  declarations: [PendingBudgetChannelComponent],
  imports: [
    CommonModule,
    PendingBudgetChannelRoutingModule
  ]
})
export class PendingBudgetChannelModule { }
