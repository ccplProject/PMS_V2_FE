import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RejectedItemPurchaseRequestComponent} from './rejected-item-purchase-request.component';

const routes: Routes = [
  {
    path: '',
    component: RejectedItemPurchaseRequestComponent,
    data: {
      title: 'Rejected Item Purchase Request',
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
export class RejectedItemPurchaseRequestRoutingModule { }
