import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingChannelFellowshipComponent } from './pending-channel-fellowship.component'

const routes: Routes = [
  {
    path: '',
    component: PendingChannelFellowshipComponent,
    data: {
      title: 'Pending For Channel Fellowship',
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
export class PendingChannelFellowshipRoutingModule { }
