import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ForwaredToFundingAgencyComponent} from './forwared-to-funding-agency.component';

const routes: Routes = [
  {
    path: '',
    component: ForwaredToFundingAgencyComponent,
    data: {
      title: 'Forwared To Funding Agency',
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
export class ForwaredToFundingAgencyRoutingModule { }
