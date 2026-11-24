import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { fellowshipRoutingModule } from './fellowship-routing.module';
import { FellowApproveComponent } from './fellow-approve/fellow-approve.component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    fellowshipRoutingModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },]
})
export class fellowshipModule {


}