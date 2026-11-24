import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ApprovedItemPurchaseRequestComponent} from './approved-item-purchase-request.component';

const routes: Routes = [
  {
    path: '',
    component: ApprovedItemPurchaseRequestComponent,
    data: {
      title: 'Approved Item Purchase Request',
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
export class ApprovedItemPurchaseRequestRoutingModule { }
