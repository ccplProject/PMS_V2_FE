import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MarkPaymentReceiptComponent } from './mark-payment-receipt.component';

const routes: Routes = [
  {
    path: '',
    component: MarkPaymentReceiptComponent,
    data: {
      title: 'Approved Item Purchase Permission',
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
export class MarkPaymentReceiptRoutingModule { }
