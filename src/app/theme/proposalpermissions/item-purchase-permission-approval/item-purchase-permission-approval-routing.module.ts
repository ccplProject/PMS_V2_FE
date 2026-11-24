import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ItemPurchasePermissionApprovalComponent } from './item-purchase-permission-approval.component';

const routes: Routes = [
  {
    path: '',
    component: ItemPurchasePermissionApprovalComponent,
    data: {
      title: 'Item Purchase Permission Approval',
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
export class ItemPurchasePermissionApprovalRoutingModule { }
