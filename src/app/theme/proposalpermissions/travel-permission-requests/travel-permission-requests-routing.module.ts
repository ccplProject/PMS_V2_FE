import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TravelPermissionRequestsComponent } from './travel-permission-requests.component';

const routes: Routes = [
  {
    path: '',
    component: TravelPermissionRequestsComponent,
    data: {
      title: 'Travel Expense Approved Accounts',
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
export class TravelPermissionRequestsRoutingModule { }
