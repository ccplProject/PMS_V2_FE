import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModeOfPurchaseComponent } from './mode-of-purchase.component';

const routes: Routes = [
  {
    path: '',
    component: ModeOfPurchaseComponent,
    data: {
      title: 'Mode of Purchase Master',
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
export class ModeOfPurchaseRoutingModule { }
