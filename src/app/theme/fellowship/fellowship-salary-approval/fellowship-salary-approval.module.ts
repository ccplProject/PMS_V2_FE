import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { FellowshipSalaryApprovalComponent } from './fellowship-salary-approval.component';
import {FellowshipSalaryApprovalRoutingModule} from './fellowship-salary-approval-routing.module';
import { FellowshipSalaryApprovalService } from './fellowship-salary-approval.service'
// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import {NewProposalModule} from '../../my-project-proposal/new-proposal/new-proposal.module'
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
// dropdown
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
    FellowshipSalaryApprovalRoutingModule,
    NewProposalModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NgbModule

  ],
  exports:[FellowshipSalaryApprovalComponent], 
  declarations: [FellowshipSalaryApprovalComponent],
  providers:[{ 
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  FellowshipSalaryApprovalService,
  allowanceDropdownService,
  DepartmentDropdownService,
  SchemeDropdownService,
  FundingAgencyDropdownService,
  SelectSubHeadDropdownService,
  SelectHeadDropdownService,

]
})
export class FellowshipSalaryApprovalModule { }
