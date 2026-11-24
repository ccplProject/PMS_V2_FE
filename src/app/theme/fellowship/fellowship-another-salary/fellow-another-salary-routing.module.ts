import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FellowshipAnotherSalaryComponent } from './fellowship-another-salary.component';

const routes: Routes = [
  {
    path: '',
    component: FellowshipAnotherSalaryComponent,
    data: {
      title: 'Apply For Fellowship',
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
export class FellowshipAnotherSalaryRoutingModule { }
