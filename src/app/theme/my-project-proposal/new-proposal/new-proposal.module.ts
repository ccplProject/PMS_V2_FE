import { InrPipe } from '../../../shared/inr.pipe';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileUploadModule } from 'ng2-file-upload';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { NewProposalRoutingModule } from './new-proposal-routing.module';
import { NewProposalComponent } from './new-proposal.component';
import { NewProposalService } from './new-proposal.service'
import { from } from 'rxjs';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
// Dropdown Service file
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { SharedModule } from '../../../shared/shared.module';

@NgModule({
  imports: [
    InrPipe,
    CommonModule,
    NewProposalRoutingModule,
    NgSelectModule,
    FileUploadModule,
    FormsModule,
    ReactiveFormsModule, 
    NgbModule,
    SharedModule
  ],
  exports:[NewProposalComponent], 
  declarations: [NewProposalComponent],
  providers: [
    NewProposalService,
    DurationDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectHeadDropdownService,
    SelectSubHeadDropdownService,
    DocumentDropdownService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },
  ],
  schemas:[CUSTOM_ELEMENTS_SCHEMA,NO_ERRORS_SCHEMA]
})
export class NewProposalModule { }