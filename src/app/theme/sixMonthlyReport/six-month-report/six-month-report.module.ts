import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from '../../../user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { SixMonthReportComponent } from './six-month-report.component';
import { SixMonthReportRoutingModule } from './six-month-report.routing.module';
import { SixMonthReportService } from './six-month-report.service';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { allowanceDropdownService } from "../../../shared/Dropdown/allowance.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { SharedModule } from '../../../shared/shared.module';
@NgModule({
  declarations: [SixMonthReportComponent],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    SixMonthReportRoutingModule,
    NewProposalModule,
    SharedModule,
    BsDatepickerModule.forRoot()],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    SixMonthReportService,
    DurationDropdownService,
    allowanceDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectSubHeadDropdownService,
    SelectHeadDropdownService,
    NewProposalService,
    DocumentDropdownService
  ]
})
export class SixMonthReportModule { }
