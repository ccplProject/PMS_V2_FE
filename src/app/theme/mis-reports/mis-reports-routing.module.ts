import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MisReportsComponent } from './mis-reports.component';

const routes: Routes = [
  {
    path: '',
    component: MisReportsComponent,
    data: {
      title: 'MIS Reports & Analytics',
      status: false
    }
  },
  {
    path: 'piHistory',
    loadChildren: () => import('../my-project-proposal/pi-all-history/pi-all-history.module').then(m => m.PiAllHistoryModule)
  },
  {
    path: ':tab',
    component: MisReportsComponent,
    data: {
      title: 'MIS Reports & Analytics',
      status: false
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MisReportsRoutingModule { }
