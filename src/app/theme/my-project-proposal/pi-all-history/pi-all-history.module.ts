import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from 'src/app/shared/shared.module';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { PiAllHistoryRoutingModule } from './pi-all-history-routing.module';
import { PiAllHistoryComponent } from './pi-all-history.component';

@NgModule({
  declarations: [PiAllHistoryComponent],
  imports: [
    CommonModule,
    FormsModule,
    NgSelectModule,
    NgbModule,
    SharedModule,
    PiAllHistoryRoutingModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    }
  ]
})
export class PiAllHistoryModule { }
