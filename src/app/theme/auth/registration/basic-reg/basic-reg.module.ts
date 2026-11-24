import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BasicRegComponent } from './basic-reg.component';
import { BasicRegRoutingModule } from './basic-reg-routing.module';
import { SharedModule } from '../../../../shared/shared.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgPasswordValidatorModule } from 'ng-password-validator';
import { BasicRegService } from './basic-reg.service';
import { NgSelectModule } from '@ng-select/ng-select';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { UserDefinationService } from 'src/app/theme/utility/user-defination/user-defination.service';

@NgModule({
  imports: [
    CommonModule,
    BasicRegRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    NgPasswordValidatorModule,
    NgSelectModule
  ],
  declarations: [BasicRegComponent,],
  providers: [BasicRegService,
    DepartmentDropdownService,
    EmployeeRoleDropdownService,
    UserDefinationService
  ]
})
export class BasicRegModule { }
