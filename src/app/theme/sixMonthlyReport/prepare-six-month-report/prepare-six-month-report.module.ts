import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { PrepareSixMonthReportComponent } from './prepare-six-month-report.component';
import { PrepareSixMonthReportRoutingModule } from './prepare-six-month-report.routing.module';
import { PrepareSixMonthReportService } from './prepare-six-month-report.service';
import { DataTablesModule } from 'angular-datatables'
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    PrepareSixMonthReportRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule, PmsGridModule

  ],
  exports: [PrepareSixMonthReportComponent],
  declarations: [PrepareSixMonthReportComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    PrepareSixMonthReportService
  ]
})
export class PrepareSixMonthReportModule { }
