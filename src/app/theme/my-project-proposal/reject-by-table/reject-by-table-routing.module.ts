import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { RejectByTableComponent } from './reject-by-table.component'
const routes: Routes = [
  {
    path: '',
    component:  RejectByTableComponent,
    data: {
      title: 'Reject Proposal By Table',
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
export class  RejectByTableRoutingModule { }