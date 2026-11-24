import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RejectedItemPurchaseRequestComponent } from './rejected-item-purchase-request.component';
import { RejectedItemPurchaseRequestRoutingModule } from './rejected-item-purchase-request-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';



@NgModule({
  declarations: [RejectedItemPurchaseRequestComponent],
  imports: [
    CommonModule,
    RejectedItemPurchaseRequestRoutingModule,
    DataTablesModule, PmsGridModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class RejectedItemPurchaseRequestModule { }
