import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UtilityRoutingModule } from './utility-routing.module';

import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
// import { DocumentMasterModule } from '../utility/document-master/document-master.module';

// ag-grid
import { AgGridModule } from 'ag-grid-angular';
import { SubRoleComponent } from './sub-role/sub-role.component';
import { ModeOfTravelModule } from './mode-of-travel/mode-of-travel.module';
import { ModeOfPurchaseModule } from './mode-of-purchase/mode-of-purchase.module';
import { CKEditorModule } from 'ng2-ckeditor';

@NgModule({
  declarations: [SubRoleComponent],
  imports: [
    CommonModule,
    UtilityRoutingModule,
    CKEditorModule,
    // ModeOfTravelModule,
    // ModeOfPurchaseModule,
    // DocumentMasterModule,
    AgGridModule,
  ],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },],
  schemas:[CUSTOM_ELEMENTS_SCHEMA,NO_ERRORS_SCHEMA]
})
export class UtilityModule { }
