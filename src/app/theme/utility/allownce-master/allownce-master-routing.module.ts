import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllownceMasterComponent } from './allownce-master/allownce-master.component';

const routes: Routes = [
  {
    path: '',
      component: AllownceMasterComponent,
      data: {
        title: 'Allownce Master',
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
export class AllownceMasterRoutingModule { }
