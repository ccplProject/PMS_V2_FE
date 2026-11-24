import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';

import { NgSelectModule } from '@ng-select/ng-select';


 import { MyProjectProposalRoutingModule } from './my-project-proposal-routing.module';
 import {MyProjectProposalComponent} from './my-project-proposal.component';

@NgModule({
  declarations: [MyProjectProposalComponent],
  imports: [
    CommonModule,
    MyProjectProposalRoutingModule,
    NgSelectModule,
  ],
  exports:[MyProjectProposalComponent], 
  
  providers:[{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  },]
})
export class MyProjectProposalModule {

 
 }