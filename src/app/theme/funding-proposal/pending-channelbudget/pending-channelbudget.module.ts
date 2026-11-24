import { CommonModule } from '@angular/common';
import { PendingChannelbudgetRoutingModule } from './pending-channelbudget-routing.module'
import { PendingChannelbudgetComponent } from './pending-channelbudget.component'
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';

@NgModule({
  declarations: [PendingChannelbudgetComponent],
  imports: [
    CommonModule,
    PendingChannelbudgetRoutingModule,
    DataTablesModule, PmsGridModule
  ],
  exports:[PendingChannelbudgetComponent],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class PendingChannelbudgetModule { }
