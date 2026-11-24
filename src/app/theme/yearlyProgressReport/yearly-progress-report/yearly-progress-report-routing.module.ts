import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {YearlyProgressReportComponent} from './yearly-progress-report.component';

const routes: Routes = [
  {
    path: '',
    component: YearlyProgressReportComponent,
    data: {
      title: 'Yearly Progress Report',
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
export class YearlyProgressReportRoutingModule { }
