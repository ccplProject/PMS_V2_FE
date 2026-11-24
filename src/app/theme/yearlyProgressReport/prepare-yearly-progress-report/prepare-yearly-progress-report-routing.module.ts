import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PrepareYearlyProgressReportComponent} from './prepare-yearly-progress-report.component';

const routes: Routes = [
  {
    path: '',
    component:PrepareYearlyProgressReportComponent,
    data: {
      title: 'Prepare Yearly Progress Report',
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
export class PrepareYearlyProgressReportRoutingModule { }
