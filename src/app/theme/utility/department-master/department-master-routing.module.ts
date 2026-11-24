import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DepartmentMasterComponent } from './department-master/department-master.component';

const routes: Routes = [
  {
    path: '',
      component: DepartmentMasterComponent,
      data: {
        title: 'Department Master',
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
export class DepartmentMasterRoutingModule { }
