import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PrepareMidTermProgressReportComponent} from './prepare-mid-term-progress-report.component';

const routes: Routes = [
  {
    path: '',
    component: PrepareMidTermProgressReportComponent,
    data: {
      title: 'Prepare Mid Term ProgressReport',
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
export class PrepareMidTermProgressReportRoutingModule { }
