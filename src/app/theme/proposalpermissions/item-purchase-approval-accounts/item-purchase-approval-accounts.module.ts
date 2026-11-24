import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemPurchaseApprovalAccountsComponent } from './item-purchase-approval-accounts.component';
import { ItemPurchaseApprovalAccountsRoutingModule } from './item-purchase-approval-accounts-routing.module';
import { DataTablesModule } from 'angular-datatables'
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';


@NgModule({
  declarations: [ItemPurchaseApprovalAccountsComponent],
  imports: [
    CommonModule,
    DataTablesModule, PmsGridModule,
    ItemPurchaseApprovalAccountsRoutingModule
  ]
})
export class ItemPurchaseApprovalAccountsModule { }
