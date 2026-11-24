import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RequestFirstSalaryComponent} from './request-first-salary.component';

const routes: Routes = [
  {
    path: '',
    component: RequestFirstSalaryComponent,
    data: {
      title: 'Request First Salary',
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
export class RequestFirstSalaryRoutingModule { }
