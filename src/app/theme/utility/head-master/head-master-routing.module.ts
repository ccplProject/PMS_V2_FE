import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HeadMasterComponent } from './head-master/head-master.component';

const routes: Routes = [
  {
    path: '',
      component: HeadMasterComponent,
      data: {
        title: 'Head Master',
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
export class HeadMasterRoutingModule { }
