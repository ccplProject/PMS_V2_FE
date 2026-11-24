import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {SanctionApprovalComponent} from './sanction-approval.component';

const routes: Routes = [
  {
    path: '',
    component: SanctionApprovalComponent,
    data: {
      title: 'Sanction Approval',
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
export class SanctionApprovalRoutingModule { }
