import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {FellowshipSalaryApprovalComponent} from './fellowship-salary-approval.component';

const routes: Routes = [
  {
    path: '',
    component: FellowshipSalaryApprovalComponent,
    data: {
      title: 'Fellowship Salary Approval',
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
export class FellowshipSalaryApprovalRoutingModule { }
