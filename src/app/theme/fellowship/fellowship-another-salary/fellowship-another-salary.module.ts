import { InrPipe } from '../../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FellowshipAnotherSalaryComponent } from './fellowship-another-salary.component';
import { FellowshipAnotherSalaryRoutingModule } from './fellow-another-salary-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { FellowshipRequestService } from '../fellowship-request/fellowship-request.service'
// datatable
import { DataTablesModule } from 'angular-datatables';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
// dropdown
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { allowanceDropdownService } from "../../../shared/Dropdown/allowance.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';

import { SharedModule } from '../../../shared/shared.module';


@NgModule({
  declarations: [FellowshipAnotherSalaryComponent],
  imports: [
    InrPipe,
    CommonModule,
    FellowshipAnotherSalaryRoutingModule,
    NgSelectModule,
    NewProposalModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule,
    SharedModule,
  ], providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    FellowshipRequestService,
    allowanceDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectSubHeadDropdownService,
    SelectHeadDropdownService,

  ]
})
export class FellowshipAnotherSalaryModule { }
