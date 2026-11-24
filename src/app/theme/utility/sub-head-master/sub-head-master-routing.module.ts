import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SubHeadMasterComponent } from './sub-head-master/sub-head-master.component';

const routes: Routes = [
  {
    path: '',
      component: SubHeadMasterComponent,
      data: {
        title: 'Sub Head Master',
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
export class SubHeadMasterRoutingModule { }
