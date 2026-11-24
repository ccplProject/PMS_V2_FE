import { InrPipe } from '../../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from '../../../user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { ResignationComponent } from './resignation.component';
import { ResignationRoutingModule } from './resignation-routing.module';
import { ResignationService } from './resignation.service'
// datatable
// datatable
import { DataTablesModule } from 'angular-datatables';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FellowFormService } from '../fellow-form/fellow-form.service';
import { allowanceDropdownService } from 'src/app/shared/Dropdown/allowance.dropdown.service';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SelectSubHeadDropdownService } from 'src/app/shared/Dropdown/SelectSubHead.dropdown.service';
import { SelectHeadDropdownService } from 'src/app/shared/Dropdown/SelectHead.dropdown.service';
import { DurationDropdownService } from 'src/app/shared/Dropdown/Duration.dropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { SharedModule } from '../../../shared/shared.module';
@NgModule({
  imports: [
    InrPipe,
    CommonModule,
    ResignationRoutingModule,
    NewProposalModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgSelectModule,
    DataTablesModule,
    NgbModule,
    CommonModule,
    
    NewProposalModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    DataTablesModule,
    NgbModule,
    SharedModule

  ],
  exports: [ResignationComponent],
  declarations: [ResignationComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    FellowFormService,
    allowanceDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectSubHeadDropdownService,
    SelectHeadDropdownService,
    DurationDropdownService,
    NewProposalService,
    DocumentDropdownService

  ]
})
export class ResignationModule { }
