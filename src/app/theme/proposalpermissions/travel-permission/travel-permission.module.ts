import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TravelPermissionComponent } from './travel-permission.component';
import {TravelPermissionRoutingModule} from './travel-permission-routing.module';
import {TravelPermissionService} from './travel-permission.service';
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
import { TravelPurposeDropdownService } from "../../../shared/Dropdown/TravelPurpose.dropdown.service";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    TravelPermissionRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule

  ],
  exports:[TravelPermissionComponent], 
  declarations: [TravelPermissionComponent],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  TravelPermissionService,
  DepartmentDropdownService,
  SchemeDropdownService,
  FundingAgencyDropdownService,
  SelectHeadDropdownService,
  SelectSubHeadDropdownService,
  TravelPurposeDropdownService
],
schemas:[CUSTOM_ELEMENTS_SCHEMA,NO_ERRORS_SCHEMA]
})
export class TravelPermissionModule { }
