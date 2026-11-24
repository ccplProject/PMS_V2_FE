import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileUploadModule } from 'ng2-file-upload';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { MarkPaymentRoutingModule } from './mark-payment-routing.module';
import { MarkPaymentComponent } from './mark-payment.component';
import { MarkPaymentService } from './mark-payment.service'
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
import { SharedModule } from '../../../shared/shared.module';
import { OpenBudgetHeadService } from '../open-budget-head/open-budget-head.service';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';


@NgModule({ 
  imports: [
    CommonModule,
    NgSelectModule,
    MarkPaymentRoutingModule,
    NewProposalModule,
    FileUploadModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule,
    SharedModule
  ],
  exports:[MarkPaymentComponent], 
  declarations: [MarkPaymentComponent],
  providers: [
    MarkPaymentService,
    DurationDropdownService,
    DurationDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectHeadDropdownService,
    SelectSubHeadDropdownService,
    OpenBudgetHeadService,
    DocumentDropdownService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },
  ]
})
export class MarkPaymentModule { }