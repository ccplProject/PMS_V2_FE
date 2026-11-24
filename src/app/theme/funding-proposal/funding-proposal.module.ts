import { InrPipe } from '../../shared/inr.pipe';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
import { FundingProposalRoutingModule } from './funding-proposal-routing.module';
import { PrintFormComponent } from './print-form/print-form.component';

@NgModule({
  declarations: [PrintFormComponent],
  imports: [
    InrPipe,
    CommonModule,
    NgSelectModule,
    FundingProposalRoutingModule,
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },]
})
export class FundingProposalModule { }