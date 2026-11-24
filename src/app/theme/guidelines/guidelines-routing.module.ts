import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { GuidelinesComponent } from './guidelines.component'

const routes: Routes = [
  {
    path: '',
    component: GuidelinesComponent,
    data: {
      title: 'Funding Proposal',
      status: false
    },

  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GuidelinesRoutingModule { }
