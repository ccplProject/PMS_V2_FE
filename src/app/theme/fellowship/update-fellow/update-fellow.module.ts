import { InrPipe } from '../../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UpdateFellowComponent } from './update-fellow.component';
import { FellowFormService } from '../fellow-form/fellow-form.service'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { DataTablesModule } from 'angular-datatables';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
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
import { UpdateFellowRoutingModule } from './update-fellow-routing.module'
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';


@NgModule({
  declarations: [UpdateFellowComponent],
  imports: [
    InrPipe,
    CommonModule,
    UpdateFellowRoutingModule,
    CommonModule,
    NgSelectModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule,
    SharedModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  }, FellowFormService,
    allowanceDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectSubHeadDropdownService,
    SelectHeadDropdownService,
    DurationDropdownService,
    NewProposalService,
    DocumentDropdownService,
    EmployeeRoleDropdownService
  ]
})
export class UpdateFellowModule { }
