import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
 import { SanctionedProjectsRoutingModule } from './sanctionedProjects-routing.module';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NgSelectModule,
    SanctionedProjectsRoutingModule
  ],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },]
})
export class SanctionedProjectsModule { }