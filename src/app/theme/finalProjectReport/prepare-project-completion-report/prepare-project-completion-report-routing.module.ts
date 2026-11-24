import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {PrepareProjectCompletionReportComponent} from './prepare-project-completion-report.component';

const routes: Routes = [
  {
    path: '',
    component: PrepareProjectCompletionReportComponent,
    data: {
      title: 'Prepare Project Completion Report',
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
export class PrepareProjectCompletionReportRoutingModule { }
