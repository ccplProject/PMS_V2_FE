import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';


import { PrepareMidTermProgressReportComponent } from './prepare-mid-term-progress-report.component';
import { PrepareMidTermProgressReportRoutingModule } from './prepare-mid-term-progress-report-routing.module';
import { PrepareMidTermProgressReportService } from './prepare-mid-term-progress-report.service'
import { DataTablesModule } from 'angular-datatables'
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'

@NgModule({
  imports: [
    CommonModule,
    PrepareMidTermProgressReportRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    DataTablesModule, PmsGridModule

  ],
  exports: [PrepareMidTermProgressReportComponent],
  declarations: [PrepareMidTermProgressReportComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    PrepareMidTermProgressReportService

  ]
})
export class PrepareMidTermProgressReportModule { }
