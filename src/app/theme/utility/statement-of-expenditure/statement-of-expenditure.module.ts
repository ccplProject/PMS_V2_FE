
import { StatementOfExpenditureComponent } from './statement-of-expenditure.component';
import { StatementOfExpenditureRoutingModule } from './statement-of-expenditure-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../../../shared/shared.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { CKEditorModule } from 'ng2-ckeditor';
import { PmsLetterEditorModule } from 'src/app/shared/pms-letter-editor/pms-letter-editor.module';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [StatementOfExpenditureComponent],
  imports: [
    CommonModule,
    StatementOfExpenditureRoutingModule,
    CKEditorModule,
    PmsLetterEditorModule,
    FormsModule,
    SharedModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    }
    
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
})
export class StatementOfExpenditureModule { }
