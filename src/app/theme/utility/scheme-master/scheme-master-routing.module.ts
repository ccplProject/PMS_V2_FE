import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SchemeMasterComponent } from './scheme-master/scheme-master.component';

const routes: Routes = [
  {
    path: '',
      component: SchemeMasterComponent,
      data: {
        title: 'Scheme Master',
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
export class SchemeMasterRoutingModule { }
