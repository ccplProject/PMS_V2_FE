import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PermissionTravelComponent } from './permission-travel.component';

const routes: Routes = [
  {
    path: '',
    component: PermissionTravelComponent,
    data: {
      title: 'Travel Permission',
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
export class PermissionTravelRoutingModule { }
