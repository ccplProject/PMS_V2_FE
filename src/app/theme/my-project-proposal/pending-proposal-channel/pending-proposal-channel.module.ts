import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingProposalChannelComponent } from './pending-proposal-channel.component';
import { PendingProposalChannelRoutingModule } from './pending-proposal-channel-routing.module';
import { FileUploadModule } from 'ng2-file-upload';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
// ag-grid
import { AgGridModule } from 'ag-grid-angular';

import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap'
import { RouterModule } from '@angular/router';
import { NewProposalComponent } from '../new-proposal/new-proposal.component';
// import {NewProposalService} from '../new-proposal/new-proposal.service'
const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true
};

@NgModule({
  declarations: [PendingProposalChannelComponent],
  imports: [
    CommonModule,
    PendingProposalChannelRoutingModule,
    NewProposalModule,
    FileUploadModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NgbModule,
    PerfectScrollbarModule,
    // RouterModule.forRoot([
    //   { path: 'proposal/edit/:TRAN_NO', component: NewProposalComponent },
    // ])
  ],
  exports: [PendingProposalChannelComponent],
  providers: [
    // NewProposalService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG,
    },
  ],


})
export class PendingProposalChannelModule { }
