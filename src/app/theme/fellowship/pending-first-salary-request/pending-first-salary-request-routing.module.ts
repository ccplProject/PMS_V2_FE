import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PendingFirstSalaryRequestComponent} from './pending-first-salary-request.component';

const routes: Routes = [
  {
    path: '',
    component: PendingFirstSalaryRequestComponent,
    data: {
      title: 'Pending First Salary Request',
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
export class PendingFirstSalaryRequestRoutingModule { }
