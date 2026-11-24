import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingTravelPermissionComponent } from './pending-travel-permission.component';

const routes: Routes = [
  {
    path: '',
    component: PendingTravelPermissionComponent,
    data: {
      title: 'Pending Travel Permission',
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
export class PendingTravelPermissionRoutingModule { }
