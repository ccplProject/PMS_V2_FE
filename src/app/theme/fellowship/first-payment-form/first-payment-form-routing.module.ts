import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FirstPaymentFormComponent } from './first-payment-form.component';

const routes: Routes = [
  {
    path: '',
    component: FirstPaymentFormComponent,
    data: {
      title: 'First Payment',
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
export class FirstPaymentFormRoutingModule { }
