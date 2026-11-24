import { InrPipe } from '../../../shared/inr.pipe';
import { TravelComponent } from './travel.component';
import { TravelRoutingModule } from './travel-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { RequestTravelPermissionService } from '../request-travel-permission/request-travel-permission.service'
// datatable
import { DataTablesModule } from 'angular-datatables';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {NewProposalModule} from '../../my-project-proposal/new-proposal/new-proposal.module'
// Dropdown Service file
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { SharedModule } from '../../../shared/shared.module';
import { DocumentDropdownService } from "../../../shared/Dropdown/DocumentDropdown.service";
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';


@NgModule({
  declarations: [TravelComponent],
  exports:[TravelComponent],
  imports: [
    InrPipe,
    CommonModule,
    TravelRoutingModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    BsDatepickerModule.forRoot(),
    NewProposalModule,
    DataTablesModule,
    NgbModule,
    SharedModule
  ],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  RequestTravelPermissionService,
  DurationDropdownService,
  DepartmentDropdownService,
  SchemeDropdownService,
  FundingAgencyDropdownService,
  SelectHeadDropdownService,
  SelectSubHeadDropdownService,
  DocumentDropdownService,
  NewProposalService
],
})
export class TravelModule { }
