import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PendingFellowshipPermissionComponent} from './pending-fellowship-permission.component';

const routes: Routes = [
  {
    path: '',
    component: PendingFellowshipPermissionComponent,
    data: {
      title: 'Pending Fellowship Permission',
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
export class PendingFellowshipPermissionRoutingModule { }
