import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RejectedTravelPermissionComponent } from './rejected-travel-permission.component';

const routes: Routes = [
  {
    path: '',
    component: RejectedTravelPermissionComponent,
    data: {
      title: 'Rejected Travel Permission',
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
export class RejectedTravelPermissionRoutingModule { }
