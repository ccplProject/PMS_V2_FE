import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModeOfPurchaseRoutingModule } from './mode-of-purchase-routing.module';
import { SharedModule } from '../../../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { ModeOfPurchaseService } from './mode-of-purchase.service';
import { ModeOfPurchaseComponent } from './mode-of-purchase.component'
@NgModule({
  declarations: [ModeOfPurchaseComponent],
  imports: [

    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DataTablesModule, PmsGridModule,
    ModeOfPurchaseRoutingModule,],
  providers: [
    ModeOfPurchaseService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class ModeOfPurchaseModule { }
