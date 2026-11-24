import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {RequestSalaryComponent} from './request-salary.component';

const routes: Routes = [
  {
    path: '',
    component: RequestSalaryComponent,
    data: {
      title: 'Request Salary',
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
export class RequestSalaryRoutingModule { }
