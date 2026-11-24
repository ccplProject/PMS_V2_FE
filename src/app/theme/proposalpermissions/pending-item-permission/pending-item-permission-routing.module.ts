import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingItemPermissionComponent } from './pending-item-permission.component';

const routes: Routes = [
  {
    path: '',
    component: PendingItemPermissionComponent,
    data: {
      title: 'Pending Item Permission',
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
export class PendingItemPermissionRoutingModule { }
