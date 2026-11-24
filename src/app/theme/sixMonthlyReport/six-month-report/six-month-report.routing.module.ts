import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SixMonthReportComponent } from './six-month-report.component';

const routes: Routes = [
  {
    path: '',
    component: SixMonthReportComponent,
    data: {
      title: 'Prepare Six Month Report',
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
export class SixMonthReportRoutingModule { }
