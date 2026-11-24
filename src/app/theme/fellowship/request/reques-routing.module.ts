import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RequestComponent} from './request.component';

const routes: Routes = [
  {
    path: '',
    component: RequestComponent,
    data: {
      title: 'Request',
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
export class RequestRoutingModule { }
