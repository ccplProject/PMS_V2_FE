import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RequestForItemPurchasePermissionComponent} from './request-for-item-purchase-permission.component';

const routes: Routes = [
  {
    path: '',
    component: RequestForItemPurchasePermissionComponent,
    data: {
      title: 'Request For Item Purchase Permission',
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
export class RequestForItemPurchasePermissionRoutingModule { }
