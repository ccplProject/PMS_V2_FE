import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingFellowshipRequestForApprovalComponent } from './pending-fellowship-request-for-approval.component';
import { PendingFellowshipRequestForApprovalRoutingModule } from './pending-fellowship-request-for-approval -routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from '../../../user-auth.interceptor'
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PendingFellowshipPermissionService } from '../pending-fellowship-permission/pending-fellowship-permission.service';


@NgModule({
  declarations: [PendingFellowshipRequestForApprovalComponent],
  imports: [
    CommonModule,
    PendingFellowshipRequestForApprovalRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NgbModule
  ], providers: [PendingFellowshipPermissionService, {
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },

  ]
})
export class PendingFellowshipRequestForApprovalModule { }
