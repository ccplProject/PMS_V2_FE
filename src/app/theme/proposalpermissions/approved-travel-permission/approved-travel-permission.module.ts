import { InrPipe } from '../../../shared/inr.pipe';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ApprovedTravelPermissionComponent } from './approved-travel-permission.component';
import { ApprovedTravelPermissionRoutingModule } from './approved-travel-permission-routing.module';
import { ApprovedTravelPermissionService } from './approved-travel-permission.service'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
// Dropdown Service file
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { SharedModule } from '../../../shared/shared.module';

import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { RequestTravelPermissionService } from '../request-travel-permission/request-travel-permission.service';
@NgModule({
  imports: [
    InrPipe,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    ApprovedTravelPermissionRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    NgbModule,
    SharedModule
  ],
  exports: [ApprovedTravelPermissionComponent],
  declarations: [ApprovedTravelPermissionComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    ApprovedTravelPermissionService,
    DurationDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectHeadDropdownService,
    SelectSubHeadDropdownService,
    NewProposalService,
    RequestTravelPermissionService
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class ApprovedTravelPermissionModule { }
