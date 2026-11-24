import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {FundSanctionProjectComponent} from './fund-sanction-project.component';

const routes: Routes = [
  {
    path: '',
    component: FundSanctionProjectComponent,
    data: {
      title: 'Approved Item Purchase Permission',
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
export class FundSanctionProjectRoutingModule { }
