import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemPurchasePermissionApprovalComponent } from './item-purchase-permission-approval.component';
import { ItemPurchasePermissionApprovalRoutingModule } from './item-purchase-permission-approval-routing.module';



@NgModule({
  declarations: [ItemPurchasePermissionApprovalComponent],
  imports: [
    CommonModule,
    ItemPurchasePermissionApprovalRoutingModule
  ]
})
export class ItemPurchasePermissionApprovalModule { }
