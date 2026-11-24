import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { PrepareProjectCompletionReportComponent } from './prepare-project-completion-report.component';
import { PrepareProjectCompletionReportRoutingModule } from './prepare-project-completion-report-routing.module';
import { PrepareProjectCompletionReportService } from './prepare-project-completion-report.service'
import { NgSelectModule } from '@ng-select/ng-select';
import { DataTablesModule } from 'angular-datatables'
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { NewProposalModule } from '../../my-project-proposal/new-proposal/new-proposal.module'

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PrepareProjectCompletionReportRoutingModule,
    NewProposalModule,
    BsDatepickerModule.forRoot(),
    NgSelectModule,
    DataTablesModule, PmsGridModule

  ],
  exports: [PrepareProjectCompletionReportComponent],
  declarations: [PrepareProjectCompletionReportComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
    PrepareProjectCompletionReportService

  ]
})
export class PrepareProjectCompletionReportModule { }
