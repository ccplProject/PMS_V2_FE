import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RejectedHodSanctionLettterComponent } from './rejected-hod-sanction-lettter.component';

const routes: Routes = [
  {
    path: '',
    component: RejectedHodSanctionLettterComponent,
    data: {
      title: 'Rejected By Hod',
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
export class RejectedHodSanctionLettterRoutingModule { }
