import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GuidelinesComponent } from '../guidelines/guidelines.component';
import { GuidelinesRoutingModule } from '../guidelines/guidelines-routing.module';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [GuidelinesComponent],
  imports: [
    CommonModule,
    GuidelinesRoutingModule,
    SharedModule
  ]
})
export class GuidelinesModule { }
