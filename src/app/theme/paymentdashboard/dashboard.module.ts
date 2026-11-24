import { InrPipe } from '../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DataTablesModule } from "angular-datatables";
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { PmsChartModule } from 'src/app/shared/pms-chart/pms-chart.module';
import { DashboardService } from './dashboard.service'
import { DashboardComponent } from './dashboard.component';
import { NotificationComponent } from './notification/notification.component';
// import { ToastrModule } from 'ngx-toastr';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [DashboardComponent, NotificationComponent],
  imports: [
    InrPipe,
    CommonModule,
    DashboardRoutingModule,
    DataTablesModule, PmsGridModule, PmsChartModule,
    NgSelectModule,
    BsDatepickerModule,
    BsDatepickerModule,
    FormsModule, 
    ReactiveFormsModule
    // ToastrModule.forRoot()
  ],
  providers: [DashboardService,
    FundingAgencyDropdownService,
    SchemeDropdownService
  ]
})
export class DashboardModule { }
