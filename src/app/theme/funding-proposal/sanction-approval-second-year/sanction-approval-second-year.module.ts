import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
// datatable
import { DataTablesModule } from 'angular-datatables';
// import { SanctionApprovalComponent } from './sanction-approval.component';
// import { SanctionApprovalRoutingModule } from './sanction-approval-routing.module';
import { SanctionApprovalService } from '../sanction-approval/sanction-approval.service';
import {SanctionApprovalSecondYearComponent} from './sanction-approval-second-year.component'
import {SanctionApprovalSecondYearRoutingModule} from './sanction-approval-second-year-routing.module'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
// Dropdown Service file
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { AllocateProjectInchargeDropdownService } from "../../../shared/Dropdown/AllocateProjectIncharge.dropdown.service";
import { EmployeeDropdownService } from "../../../shared/Dropdown/Employeedropdown.service";
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { SharedModule } from '../../../shared/shared.module';

@NgModule({
  imports: [
     CommonModule,
       FormsModule,
       ReactiveFormsModule,
       NgSelectModule,
       DataTablesModule,
       SanctionApprovalSecondYearRoutingModule,
       NewProposalModule,
       BsDatepickerModule.forRoot(),
       NgbModule,
       SharedModule
  ],
  exports: [SanctionApprovalSecondYearComponent],
    declarations: [SanctionApprovalSecondYearComponent],
    providers: [{
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },
      SanctionApprovalService,
      DurationDropdownService,
      AllocateProjectInchargeDropdownService,
      DurationDropdownService,
      DepartmentDropdownService,
      SchemeDropdownService,
      FundingAgencyDropdownService,
      SelectHeadDropdownService,
      SelectSubHeadDropdownService,
      NewProposalService,
      EmployeeDropdownService
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class SanctionApprovalSecondYearModule { }
