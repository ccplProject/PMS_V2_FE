import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RequestTravelEstimateComponent} from './request-travel-estimate.component';

const routes: Routes = [
  {
    path: '',
    component: RequestTravelEstimateComponent,
    data: {
      title: 'Request Travel Estimate',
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
export class RequestTravelEstimateRoutingModule { }
