import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { RejectedByHodComponent } from './rejected-by-hod.component'
const routes: Routes = [
  {
    path: '',
    component:  RejectedByHodComponent,
    data: {
      title: 'Reject Proposal By HOD',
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
export class  RejectedByHodRoutingModule { }