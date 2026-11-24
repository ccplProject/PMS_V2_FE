import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UpdateFellowComponent } from './update-fellow.component';

const routes: Routes = [
  {
    path: '',
    component: UpdateFellowComponent,
    data: {
      title: 'Resignation',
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
export class UpdateFellowRoutingModule { }
