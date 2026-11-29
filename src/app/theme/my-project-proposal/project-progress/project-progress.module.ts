import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from 'src/app/shared/shared.module';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { ProjectProgressRoutingModule } from './project-progress-routing.module';
import { ProjectProgressComponent } from './project-progress.component';

@NgModule({
  declarations: [ProjectProgressComponent],
  imports: [
    CommonModule,
    FormsModule,
    NgbModule,
    SharedModule,
    ProjectProgressRoutingModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: UserAuthInterceptor,
      multi: true
    }
  ]
})
export class ProjectProgressModule { }
