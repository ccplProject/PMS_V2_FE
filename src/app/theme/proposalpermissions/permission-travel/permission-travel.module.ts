import { InrPipe } from '../../../shared/inr.pipe';

import { PermissionTravelComponent } from './permission-travel.component';
import { PermissionTravelRoutingModule } from './permission-travel-routing.module';

import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { RequestTravelPermissionService } from '../request-travel-permission/request-travel-permission.service'
// datatable
import { DataTablesModule } from 'angular-datatables';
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
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { PendingChannelbudgetModule } from '../../funding-proposal/pending-channelbudget/pending-channelbudget.module';



@NgModule({
  declarations: [PermissionTravelComponent],
  imports: [
    InrPipe,
    CommonModule,
    CommonModule,
    PermissionTravelRoutingModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    BsDatepickerModule.forRoot(),
    NewProposalModule,
    DataTablesModule,
    NgbModule,
    SharedModule,
    PendingChannelbudgetModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    RequestTravelPermissionService,
    DurationDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectHeadDropdownService,
    SelectSubHeadDropdownService,
    DocumentDropdownService,
    NewProposalService,
    EmployeeRoleDropdownService
  ],
})
export class PermissionTravelModule { }
