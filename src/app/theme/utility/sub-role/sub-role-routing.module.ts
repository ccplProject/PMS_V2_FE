import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SubRoleComponent } from './sub-role.component';

const routes: Routes = [
  {
    path: '',
    component: SubRoleComponent,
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
export class SubRoleRoutingModule { }
