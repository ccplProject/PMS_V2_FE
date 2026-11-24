import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RejectedFellowshipPermissionComponent} from './rejected-fellowship-permission.component';

const routes: Routes = [
  {
    path: '',
    component: RejectedFellowshipPermissionComponent,
    data: {
      title: 'Rejected Fellowship Permission',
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
export class RejectedFellowshipPermissionRoutingModule { }
