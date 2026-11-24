import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SanctionBudegetlistComponent } from './sanction-budegetlist.component'

const routes: Routes = [
  {
    path: '',
    component: SanctionBudegetlistComponent,
    data: {
      title: 'Sancion Budget List',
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
export class SanctionBudegetlistRoutingModule { }
