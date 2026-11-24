import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingChannelbudgetComponent } from './pending-channelbudget.component';

const routes: Routes = [
  {
    path: '',
    component: PendingChannelbudgetComponent,
    data: {
      title: 'Forward to Apex Bodies',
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
export class PendingChannelbudgetRoutingModule { }
