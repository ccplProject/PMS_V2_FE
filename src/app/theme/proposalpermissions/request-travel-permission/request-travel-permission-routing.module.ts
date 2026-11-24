import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RequestTravelPermissionComponent} from './request-travel-permission.component';

const routes: Routes = [
  {
    path: '',
    component: RequestTravelPermissionComponent,
    data: {
      title: 'Request Travel Permission',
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
export class RequestTravelPermissionRoutingModule { }
