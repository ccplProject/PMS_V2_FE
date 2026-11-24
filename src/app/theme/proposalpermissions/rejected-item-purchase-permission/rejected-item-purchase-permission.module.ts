import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RejectedItemPurchasePermissionComponent } from './rejected-item-purchase-permission.component';
import { RejectedItemPurchasePermissionRoutingModule } from './rejected-item-purchase-permission-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';


@NgModule({
  declarations: [RejectedItemPurchasePermissionComponent],
  imports: [
    CommonModule, DataTablesModule, PmsGridModule,
    RejectedItemPurchasePermissionRoutingModule
  ]
})
export class RejectedItemPurchasePermissionModule { }
