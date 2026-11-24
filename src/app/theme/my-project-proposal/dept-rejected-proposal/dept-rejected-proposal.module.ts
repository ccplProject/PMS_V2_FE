import { DeptRejectedProposalRoutingModule } from './dept-rejected-proposal-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileUploadModule } from 'ng2-file-upload';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { DeptRejectedProposalComponent } from './dept-rejected-proposal.component';
import { PendingApprovalService } from '../pending-approval/pending-approval.service'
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
import { SharedModule } from '../../../shared/shared.module';

 const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true
};


@NgModule({
  declarations: [DeptRejectedProposalComponent],
  imports: [
    CommonModule,
    DeptRejectedProposalRoutingModule,
    CommonModule,
    NewProposalModule,
    FileUploadModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NgbModule,
    PerfectScrollbarModule,
    RouterModule,
    SharedModule
  ],
  exports:[DeptRejectedProposalComponent], 
   providers: [
    PendingApprovalService,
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
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class DeptRejectedProposalModule { }
