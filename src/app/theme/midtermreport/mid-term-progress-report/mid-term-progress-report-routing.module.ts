import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {MidTermProgressReportComponent} from './mid-term-progress-report.component';

const routes: Routes = [
  {
    path: '',
    component: MidTermProgressReportComponent,
    data: {
      title: 'Mid Term Progress Report',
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
export class MidTermProgressReportRoutingModule { }
