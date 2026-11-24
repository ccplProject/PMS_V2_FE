import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ForwaredToSanctionApprovalComponent } from './forwared-to-sanction-approval.component';

const routes: Routes = [
  {
    path: '',
    component: ForwaredToSanctionApprovalComponent,
    data: {
      title: 'Forward to Apex Bodies',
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
export class ForwaredToSanctionApprovalRoutingModule { }
