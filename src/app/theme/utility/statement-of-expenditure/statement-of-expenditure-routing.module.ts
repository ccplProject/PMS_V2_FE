import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StatementOfExpenditureComponent } from './statement-of-expenditure.component';

const routes: Routes = [
  {
    path: '',
    component: StatementOfExpenditureComponent,
    data: {
      title: 'Employee',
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
export class StatementOfExpenditureRoutingModule { }
