import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { NgSelectModule } from '@ng-select/ng-select';
 import { proposalpermissionsRoutingModule } from './proposalpermissions-routing.module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    NgSelectModule,
    proposalpermissionsRoutingModule
  ],
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },]
})
export class proposalpermissionsModule {

 
 } 