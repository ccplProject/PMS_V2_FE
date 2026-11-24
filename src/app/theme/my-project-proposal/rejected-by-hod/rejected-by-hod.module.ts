import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RejectedByHodComponent } from './rejected-by-hod.component';
import { RejectedByHodRoutingModule } from './rejected-by-hod-routing.module'
import { FileUploadModule } from 'ng2-file-upload';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
// ag-grid
import { AgGridModule } from 'ag-grid-angular';
// datatable
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap'
import { RouterModule } from '@angular/router';

// import {NewProposalService} from '../new-proposal/new-proposal.service'
const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true
};



@NgModule({
  declarations: [RejectedByHodComponent],
  imports: [
    CommonModule,
    RejectedByHodRoutingModule,
    CommonModule,
    FileUploadModule,
    NgSelectModule,
    DataTablesModule, PmsGridModule,
    NgbModule,
    PerfectScrollbarModule,
  ],
  providers:[// NewProposalService,
  {
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },
  {
    provide: PERFECT_SCROLLBAR_CONFIG,
    useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG,
  },]
})
export class RejectedByHodModule { }
