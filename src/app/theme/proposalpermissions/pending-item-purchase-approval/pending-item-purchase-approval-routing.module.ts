import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingItemPurchaseApprovalComponent } from './pending-item-purchase-approval.component';

const routes: Routes = [
  {
    path: '',
    component: PendingItemPurchaseApprovalComponent,
    data: {
      title: 'Pending Item Purchase Approval',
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
export class PendingItemPurchaseApprovalRoutingModule { }
