import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SectionletterRoutingModule } from './sectionletter-routing.module';
import { SectionletterComponent } from './sectionletter.component';
import { SharedModule } from '../../../shared/shared.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { CKEditorModule } from 'ng2-ckeditor';
import { PmsLetterEditorModule } from 'src/app/shared/pms-letter-editor/pms-letter-editor.module';
import { FormsModule } from '@angular/forms';
@NgModule({
  declarations: [SectionletterComponent],
  imports: [
    CommonModule,
    SectionletterRoutingModule,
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
    },
  ],
})
export class SectionletterModule { }
