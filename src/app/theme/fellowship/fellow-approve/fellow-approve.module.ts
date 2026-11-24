import { InrPipe } from '../../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from '../../../user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { DataTablesModule } from 'angular-datatables';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { allowanceDropdownService } from "../../../shared/Dropdown/allowance.dropdown.service";
import { DepartmentDropdownService } from '../../../shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from '../../../shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from '../../../shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from '../../../shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from '../../../shared/Dropdown/SelectHead.dropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { FellowApproveComponent } from './fellow-approve.component'
import { FellowFormRoutingModule } from './fellow-approve-routing.module'
@NgModule({
  declarations: [FellowApproveComponent],
  imports: [
    InrPipe,
    CommonModule,
    NgSelectModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule,
    FellowFormRoutingModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    allowanceDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectSubHeadDropdownService,
    SelectHeadDropdownService,
    DurationDropdownService,
    NewProposalService
  ]
})
export class FellowApproveModule { }
