import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModeOfTravelComponent } from './mode-of-travel.component';

const routes: Routes = [
  {
    path: '',
    component: ModeOfTravelComponent,
    data: {
      title: 'Mode of Travel Master',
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
export class ModeOfTravelRoutingModule { }
