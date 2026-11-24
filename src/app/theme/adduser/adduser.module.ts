import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdduserComponent } from './adduser.component';
import { AdduserRoutingModule } from './adduser-routing.module';
import { AddUSerService } from './adduser.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { RoledataDropdown } from '../../shared/Dropdown/roledataDropdown.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { AgGridModule } from 'ag-grid-angular';
import { NgPasswordValidatorModule } from 'ng-password-validator';



@NgModule({
  declarations: [AdduserComponent],
  imports: [
    CommonModule,
    AdduserRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgSelectModule,
    AgGridModule,
    NgPasswordValidatorModule
  ],
  providers: [RoledataDropdown, AddUSerService]
})
export class AdduserModule { }
