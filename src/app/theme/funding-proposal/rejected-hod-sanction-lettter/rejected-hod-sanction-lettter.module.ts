import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RejectedHodSanctionLettterRoutingModule } from './rejected-hod-sanction-lettter-routing.module';
import { RejectedHodSanctionLettterComponent } from './rejected-hod-sanction-lettter.component';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';


@NgModule({
  declarations: [RejectedHodSanctionLettterComponent],
  imports: [
    CommonModule,
    RejectedHodSanctionLettterRoutingModule,
    DataTablesModule, PmsGridModule
  ]
})
export class RejectedHodSanctionLettterModule { }
