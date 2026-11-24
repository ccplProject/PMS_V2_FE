import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingItemPurchasePermissionRequestsComponent } from './pending-item-purchase-permission-requests.component';
import { PendingItemPurchasePermissionRequestsRoutingModule } from './pending-item-purchase-permission-requests-routing.module';

import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { SharedModule } from '../../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';


@NgModule({
  declarations: [PendingItemPurchasePermissionRequestsComponent],
  imports: [
    CommonModule,
    PendingItemPurchasePermissionRequestsRoutingModule,
    CommonModule,
    DataTablesModule, PmsGridModule,
    SharedModule,
    NgSelectModule,
    ReactiveFormsModule,
    FormsModule
  ], providers: [NewProposalService]
})
export class PendingItemPurchasePermissionRequestsModule { }
