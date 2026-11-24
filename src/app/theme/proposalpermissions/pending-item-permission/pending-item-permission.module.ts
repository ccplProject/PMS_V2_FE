import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingItemPermissionComponent } from './pending-item-permission.component';
import { PendingItemPermissionRoutingModule } from './pending-item-permission-routing.module';
import { PendingItemPermissionService } from './pending-item-permission.service'
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { SharedModule } from '../../../shared/shared.module';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
@NgModule({
  declarations: [PendingItemPermissionComponent],
  imports: [
    CommonModule,
    DataTablesModule, PmsGridModule,
    PendingItemPermissionRoutingModule,
    SharedModule,
    NgSelectModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  }, PendingItemPermissionService, NewProposalService]
})
export class PendingItemPermissionModule { }
