import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ItemPurchasePermissionComponent} from './item-purchase-permission.component';

const routes: Routes = [
  {
    path: '',
    component: ItemPurchasePermissionComponent,
    data: {
      title: 'Item Purchase Permission',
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
export class ItemPurchasePermissionRoutingModule { }
