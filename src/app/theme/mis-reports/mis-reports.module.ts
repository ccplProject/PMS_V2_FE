import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MisReportsComponent } from './mis-reports.component';
import { MisReportsRoutingModule } from './mis-reports-routing.module';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [MisReportsComponent],
  imports: [
    CommonModule,
    FormsModule,
    MisReportsRoutingModule,
    SharedModule
  ]
})
export class MisReportsModule { }
