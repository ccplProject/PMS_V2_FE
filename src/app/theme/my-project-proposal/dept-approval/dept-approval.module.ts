import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeptApprovalComponent } from './dept-approval.component';
import { DeptApprovalRoutingModule } from './dept-approval-routing.module';
import { DataTablesModule } from 'angular-datatables';
import { PmsGridModule } from 'src/app/shared/pms-grid/pms-grid.module';



@NgModule({
  declarations: [DeptApprovalComponent],
  imports: [
    CommonModule,
    DeptApprovalRoutingModule,
    DataTablesModule, PmsGridModule
  ]
})
export class DeptApprovalModule { }
