import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { MarkPaymentComponent } from './mark-payment.component';
const routes: Routes = [
  {
    path: '',
    component:  MarkPaymentComponent,
    data: {
      title: 'Mark Payment',
      icon: 'icon-home',
      caption: 'lorem ipsum dolor sit amet, consectetur adipisicing elit',
      status: true
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class  MarkPaymentRoutingModule { }