import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ApprovedComponent} from './approved.component';

const routes: Routes = [
  {
    path: '',
    component: ApprovedComponent,
    data: {
      title: 'Pending For Approval',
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
export class ApprovedRoutingModule { }
