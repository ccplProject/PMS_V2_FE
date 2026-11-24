import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingItemPurchasePermissionRequestsComponent } from './pending-item-purchase-permission-requests.component';

const routes: Routes = [
  {
    path: '',
    component: PendingItemPurchasePermissionRequestsComponent,
    data: {
      title: 'Pending Item Purchase Permission Requests',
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
export class PendingItemPurchasePermissionRequestsRoutingModule { }
