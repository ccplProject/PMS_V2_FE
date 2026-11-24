import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';

import { YearlyProgressReportComponent } from './yearly-progress-report.component';
import { YearlyProgressReportRoutingModule } from './yearly-progress-report-routing.module';
import { YearlyProgressReportService } from './yearly-progress-report.service';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { SharedModule } from '../../../shared/shared.module';
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { allowanceDropdownService } from "../../../shared/Dropdown/allowance.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    YearlyProgressReportRoutingModule,
    NewProposalModule,
    SharedModule

  ],
  exports: [YearlyProgressReportComponent],
  declarations: [YearlyProgressReportComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    YearlyProgressReportService,
    NewProposalService,
    DocumentDropdownService,
    DurationDropdownService,
    allowanceDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectSubHeadDropdownService,
    SelectHeadDropdownService,
  ]
})
export class YearlyProgressReportModule { }
