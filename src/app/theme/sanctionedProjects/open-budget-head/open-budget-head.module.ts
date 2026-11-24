import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileUploadModule } from 'ng2-file-upload';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { OpenBudgetHeadRoutingModule } from './open-budget-head-routing.module';
import { OpenBudgetHeadComponent } from './open-budget-head.component';
import { OpenBudgetHeadService } from './open-budget-head.service'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import {NewProposalModule} from '../../my-project-proposal/new-proposal/new-proposal.module'
// datatable
import { DataTablesModule } from 'angular-datatables';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
// Dropdown Service file
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { BankDetailsDropdownService } from "../../../shared/Dropdown/BankDetails.dropdown.service";
import { BankBranchDropdownService } from "../../../shared/Dropdown/BankBranch.dropdown.service";
import { SharedModule } from '../../../shared/shared.module';

@NgModule({ 
  imports: [
    CommonModule,
    NgSelectModule,
    OpenBudgetHeadRoutingModule,
    NewProposalModule,
    FileUploadModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule,
    SharedModule
    
  ],
  exports:[OpenBudgetHeadComponent], 
  declarations: [OpenBudgetHeadComponent],
  providers: [
    OpenBudgetHeadService,
    DurationDropdownService,
    BankDetailsDropdownService,
    BankBranchDropdownService,
    DurationDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectHeadDropdownService,
    SelectSubHeadDropdownService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },
  ],
  schemas:[NO_ERRORS_SCHEMA]
})
export class OpenBudgetHeadModule { }