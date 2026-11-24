import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RequestForItemPurchasePermissionComponent } from './request-for-item-purchase-permission.component';
import { RequestForItemPurchasePermissionRoutingModule } from './request-for-item-purchase-permission-routing.module';
import { DataTablesModule } from 'angular-datatables'
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { RequestForItemPermissionService } from './request-for-item-purchase-permission.service'

@NgModule({
  declarations: [RequestForItemPurchasePermissionComponent],
  imports: [
    CommonModule, DataTablesModule, PmsGridModule,
    RequestForItemPurchasePermissionRoutingModule
  ],
  providers: [RequestForItemPermissionService]
})
export class RequestForItemPurchasePermissionModule { }
