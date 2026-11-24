import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import{DashboardComponent} from './dashboard.component';
import { NotificationComponent } from './notification/notification.component';
const routes: Routes = [
  // {
  //   path: 'dashboard',
  //   loadChildren: () => import('./dashboard.module').then(m => m.DashboardModule)
  // },
  {
    path: '',
    data: {
      title: 'Dashboard',
    
    },
  component: DashboardComponent,
  },{
    path:'notification',
    data:{
      title: 'Notification'
    },
    component: NotificationComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
