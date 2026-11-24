import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { FinalProjectCompletionReportComponent } from './final-project-completion-report.component';
import { FinalProjectCompletionReportRoutingModule } from './final-project-completion-report-routing.module';
import { FinalProjectCompletionReportService } from './final-project-completion-report.service'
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
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    FinalProjectCompletionReportRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    SharedModule,
    NgSelectModule
  ],
  exports: [FinalProjectCompletionReportComponent],
  declarations: [FinalProjectCompletionReportComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    FinalProjectCompletionReportService,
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
export class FinalProjectCompletionReportModule { }
