import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarkPaymentReceiptComponent } from './mark-payment-receipt.component';
import { MarkPaymentReceiptRoutingModule } from './mark-payment-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { AgGridModule } from 'ag-grid-angular';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MarkPaymentService } from '../mark-payment/mark-payment.service';


@NgModule({
  declarations: [MarkPaymentReceiptComponent],
  imports: [
    CommonModule,
    MarkPaymentReceiptRoutingModule,
    CommonModule,
    DataTablesModule, PmsGridModule,
    CommonModule,
    NgSelectModule,
    NewProposalModule,
    NgbModule,
  ],providers:[MarkPaymentService]
})
export class MarkPaymentReceiptModule { }
