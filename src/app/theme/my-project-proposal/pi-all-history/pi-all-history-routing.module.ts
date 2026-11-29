import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PiAllHistoryComponent } from './pi-all-history.component';

const routes: Routes = [
  {
    path: '',
    component: PiAllHistoryComponent,
    data: {
      title: 'PI All History (Proposal History & Past Sanctions)',
      status: false
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PiAllHistoryRoutingModule { }
