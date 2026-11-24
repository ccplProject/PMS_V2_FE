import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingItemPurchaseApprovalComponent } from './pending-item-purchase-approval.component';
import { PendingItemPurchaseApprovalRoutingModule } from './pending-item-purchase-approval-routing.module';
import { DataTablesModule } from 'angular-datatables'
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';


@NgModule({
  declarations: [PendingItemPurchaseApprovalComponent],
  imports: [
    CommonModule, DataTablesModule, PmsGridModule,
    PendingItemPurchaseApprovalRoutingModule
  ]
})
export class PendingItemPurchaseApprovalModule { }
