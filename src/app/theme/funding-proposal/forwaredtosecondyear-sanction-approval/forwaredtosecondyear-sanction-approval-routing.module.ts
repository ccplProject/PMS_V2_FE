import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ForwaredtosecondyearSanctionApprovalComponent } from './forwaredtosecondyear-sanction-approval.component';

const routes: Routes = [
  {
    path: '',
    component: ForwaredtosecondyearSanctionApprovalComponent,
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
export class ForwaredtosecondyearSanctionApprovalRoutingModule { }
