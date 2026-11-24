import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ApprovedFellowshipComponent} from './approved-fellowship.component';

const routes: Routes = [
  {
    path: '',
    component: ApprovedFellowshipComponent,
    data: {
      title: 'Approved Fellowship',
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
export class ApprovedFellowshipRoutingModule { }
