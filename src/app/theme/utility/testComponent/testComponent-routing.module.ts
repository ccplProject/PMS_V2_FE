import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { testComponentComponent } from './testComponent.component';

const routes: Routes = [
  {
    path: '',
    component: testComponentComponent,
    data: {
      title: 'Role Priority',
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
export class testComponentRoutingModule { }
