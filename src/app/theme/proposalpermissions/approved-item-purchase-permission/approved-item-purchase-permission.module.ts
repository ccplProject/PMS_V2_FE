import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ApprovedItemPurchasePermissionComponent } from './approved-item-purchase-permission.component';
import {ApprovedItemPurchasePermissionRoutingModule} from './approved-item-purchase-permission-routing.module';
import {ApprovedItemPurchasePermissionService} from './approved-item-purchase-permission.service'
// datatable
import { DataTablesModule } from 'angular-datatables';

import {NewProposalModule} from '../../my-project-proposal/new-proposal/new-proposal.module'
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
// Dropdown Service file
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    ApprovedItemPurchasePermissionRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule


  ],
  exports:[ApprovedItemPurchasePermissionComponent], 
  declarations: [ApprovedItemPurchasePermissionComponent],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  ApprovedItemPurchasePermissionService,
  DurationDropdownService,
  DepartmentDropdownService,
  SchemeDropdownService,
  FundingAgencyDropdownService,
  SelectHeadDropdownService,
  SelectSubHeadDropdownService,

],
schemas: [ CUSTOM_ELEMENTS_SCHEMA ,NO_ERRORS_SCHEMA]
})
export class ApprovedItemPurchasePermissionModule { }
