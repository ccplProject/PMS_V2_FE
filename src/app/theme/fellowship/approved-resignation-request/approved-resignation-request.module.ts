import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from '../../../user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { ApprovedResignationRequestComponent } from './approved-resignation-request.component';
import {ApprovedResignationRequestRoutingModule} from './approved-resignation-request-routing.module';
import { ApprovedResignationRequestService } from './approved-resignation-request.service';
// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import {NewProposalModule} from '../../my-project-proposal/new-proposal/new-proposal.module'
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [
    CommonModule,
    ApprovedResignationRequestRoutingModule,
    NewProposalModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NgbModule

  ],
  exports:[ApprovedResignationRequestComponent], 
  declarations: [ApprovedResignationRequestComponent],
  providers:[{ 
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  ApprovedResignationRequestService,
  

]
})
export class ApprovedResignationrequestModule { }
