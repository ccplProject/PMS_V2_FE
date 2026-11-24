import { InrPipe } from '../../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BudgetDistributionProcessComponent } from './budget-distribution-process.component';
import { BudgetDistributionProcessRoutingModule } from './budget-distribution-process-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SharedModule } from '../../../shared/shared.module';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { OpenBudgetHeadService } from '../../sanctionedProjects/open-budget-head/open-budget-head.service';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { ApprovedService } from '../../funding-proposal/approved/approved.service';

@NgModule({
  declarations: [BudgetDistributionProcessComponent],
  imports: [
    InrPipe,
    CommonModule,
    BudgetDistributionProcessRoutingModule,
    NewProposalModule,
    FormsModule,
    NgSelectModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgbModule,
    SharedModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    ApprovedService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectHeadDropdownService,
    SelectSubHeadDropdownService,
    DocumentDropdownService,
    OpenBudgetHeadService,
    EmployeeRoleDropdownService


  ]
})
export class BudgetDistributionProcessModule { }
