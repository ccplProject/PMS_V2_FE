import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RejectedItemPurchasePermissionComponent } from './rejected-item-purchase-permission.component';

const routes: Routes = [
  {
    path: '',
    component: RejectedItemPurchasePermissionComponent,
    data: {
      title: 'Rejected Item Purchase Permission',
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
export class RejectedItemPurchasePermissionRoutingModule { }
