import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { FundingAgencyComponent } from './funding-agency.component';

const routes: Routes = [
  {
    path: '',
    component: FundingAgencyComponent,
    data: {
      title: 'Funding Agency',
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
export class FundingAgencyRoutingModule { }
