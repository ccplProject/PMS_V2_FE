import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AdduserComponent} from './adduser.component';

const routes: Routes = [
  {
    path: '',
    component: AdduserComponent,
    data: {
      title: 'variants of nav bar',
      icon: 'icon-layout-cta-right',
      caption: 'variants color of nav bar',
      status: true
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdduserRoutingModule { }
