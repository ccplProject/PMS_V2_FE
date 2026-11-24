import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from '../../../user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { RejectedFellowshipPermissionComponent } from './rejected-fellowship-permission.component';
import {RejectedFellowshipPermissionRoutingModule} from './rejected-fellowship-permission-routing.module';
import { RejectedFellowshipPermissionService } from './rejected-fellowship-permission.service'
// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import {NewProposalModule} from '../../my-project-proposal/new-proposal/new-proposal.module'
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [
    CommonModule,
    RejectedFellowshipPermissionRoutingModule,
    NewProposalModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NgbModule

  ],
  exports:[RejectedFellowshipPermissionComponent], 
  declarations: [RejectedFellowshipPermissionComponent],
  providers:[{ 
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  RejectedFellowshipPermissionService,
  
]
})
export class RejectedFellowshipPermissionModule { }
