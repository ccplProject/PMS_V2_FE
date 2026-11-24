import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ApplyForFellowshipComponent} from './apply-for-fellowship.component';

const routes: Routes = [
  {
    path: '',
    component: ApplyForFellowshipComponent,
    data: {
      title: 'Apply For Fellowship',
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
export class ApplyForFellowshipRoutingModule { }
