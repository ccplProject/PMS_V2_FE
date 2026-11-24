import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {FellowshipRequestComponent} from './fellowship-request.component'

const routes: Routes = [
  {
    path: '',
    component: FellowshipRequestComponent,
    data: {
      title: 'Fellowship Request',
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
export class FellowshipRequestRoutingModule { }
