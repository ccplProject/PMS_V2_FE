import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ItemPurchaseApprovalAccountsComponent } from './item-purchase-approval-accounts.component';

const routes: Routes = [
  {
    path: '',
    component: ItemPurchaseApprovalAccountsComponent,
    data: {
      title: 'Item Purchase Approval Accounts',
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
export class ItemPurchaseApprovalAccountsRoutingModule { }
