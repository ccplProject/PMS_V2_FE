import { InrPipe } from '../../../shared/inr.pipe';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ItemPurchasePermissionComponent } from './item-purchase-permission.component';
import { ItemPurchasePermissionRoutingModule } from './item-purchase-permission-routing.module';
import { ItemPurchasePermissionService } from './item-purchase-permission.service';
// datatable
import { DataTablesModule } from 'angular-datatables';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'
// Dropdown Service file
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { DepartmentDropdownService } from "../../../shared/Dropdown/Department.dropdown.service";
import { SchemeDropdownService } from "../../../shared/Dropdown/SchemeName.dropdown.Service";
import { FundingAgencyDropdownService } from "../../../shared/Dropdown/FundingAgency.dropdown.service";
import { SelectHeadDropdownService } from "../../../shared/Dropdown/SelectHead.dropdown.service";
import { SelectSubHeadDropdownService } from "../../../shared/Dropdown/SelectSubHead.dropdown.service";
import { ModeOfPurchaseDropdownService } from "../../../shared/Dropdown/ModeOfPurchase.dropdwon.service";
import { SharedModule } from '../../../shared/shared.module';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';

@NgModule({
  imports: [
    InrPipe,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    ItemPurchasePermissionRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule,
    NgbModule,
    SharedModule

  ],
  exports: [ItemPurchasePermissionComponent],
  declarations: [ItemPurchasePermissionComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    EmployeeRoleDropdownService,
    ItemPurchasePermissionService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectHeadDropdownService,
    SelectSubHeadDropdownService,
    ModeOfPurchaseDropdownService,
    DocumentDropdownService,
    NewProposalService

  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class ItemPurchasePermissionModule { }
