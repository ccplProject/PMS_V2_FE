import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingForChannelComponent } from './pending-for-channel.component';
import { PendingItemPermissionRoutingModule } from './pending-for-channel-routing.module';

import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { SharedModule } from '../../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';


@NgModule({
  declarations: [PendingForChannelComponent],
  imports: [
    CommonModule,
    PendingItemPermissionRoutingModule,
    SharedModule,
    NgSelectModule,
    ReactiveFormsModule,
    FormsModule,
    DataTablesModule, PmsGridModule
  ], providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  }, NewProposalService]
})
export class PendingForChannelModule { }
