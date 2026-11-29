import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProjectProgressComponent } from './project-progress.component';

const routes: Routes = [
  {
    path: '',
    component: ProjectProgressComponent,
    data: {
      title: 'Detailed Project & Cash Progress',
      status: false
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProjectProgressRoutingModule { }
