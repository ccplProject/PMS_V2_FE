import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FellowFormComponent } from './fellow-form.component';

const routes: Routes = [
  {
    path: '',
    component: FellowFormComponent,
    data: {
      title: 'Apply For Fellowship',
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
export class FellowFormRoutingModule { }
