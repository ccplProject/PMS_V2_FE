import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PendingChannelFellowshipComponent } from './pending-channel-fellowship.component';
import { PendingChannelFellowshipRoutingModule } from './pending-channel-fellowship-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { ApplyForFellowshipService } from '../apply-for-fellowship/apply-for-fellowship.service'
// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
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


@NgModule({
  declarations: [PendingChannelFellowshipComponent],
  imports: [
    CommonModule,
    PendingChannelFellowshipRoutingModule,
    NgSelectModule,
    NewProposalModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule, PmsGridModule,
    NgbModule
  ],
  exports: [PendingChannelFellowshipComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    ApplyForFellowshipService,
    allowanceDropdownService,
    DepartmentDropdownService,
    SchemeDropdownService,
    FundingAgencyDropdownService,
    SelectSubHeadDropdownService,
    SelectHeadDropdownService,
  ]
})
export class PendingChannelFellowshipModule { }
