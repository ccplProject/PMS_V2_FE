import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {FinalProjectCompletionReportComponent} from './final-project-completion-report.component';

const routes: Routes = [
  {
    path: '',
    component: FinalProjectCompletionReportComponent,
    data: {
      title: 'Final Project Completion Report',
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
export class FinalProjectCompletionReportRoutingModule { }
