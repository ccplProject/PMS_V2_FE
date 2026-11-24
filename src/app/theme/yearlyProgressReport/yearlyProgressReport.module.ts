import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';


 import { YearlyProgressReportRoutingModule } from './yearlyProgressReport-routing.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NgSelectModule,
    YearlyProgressReportRoutingModule,
    BsDatepickerModule,
    BsDatepickerModule
  ],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },]
})
export class YearlyProgressReportModule {

 
 }