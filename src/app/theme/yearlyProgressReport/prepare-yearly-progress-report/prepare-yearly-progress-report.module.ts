import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { PrepareYearlyProgressReportComponent } from './prepare-yearly-progress-report.component';
import { PrepareYearlyProgressReportRoutingModule } from './prepare-yearly-progress-report-routing.module';
import { PrepareYearlyProgressReportService } from './prepare-yearly-progress-report.service';
import { DataTablesModule } from 'angular-datatables'
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgSelectModule,
    PrepareYearlyProgressReportRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule, PmsGridModule

  ],
  exports: [PrepareYearlyProgressReportComponent],
  declarations: [PrepareYearlyProgressReportComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    PrepareYearlyProgressReportService
  ]
})
export class PrepareYearlyProgressReportModule { }
