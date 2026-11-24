import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SanctionComponent } from './sanction.component';

const routes: Routes = [
  {
    path: '',
    component: SanctionComponent,
    data: {
      title: 'Pending For Sanction',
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
export class SanctionRoutingModule { }
