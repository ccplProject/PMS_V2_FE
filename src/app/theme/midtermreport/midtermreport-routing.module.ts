import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

 
 const routes: Routes = [
   {
     path: '',
     data: {
       title: 'Mid Term Report',
       status: false
     },
     children: [

      {
        path: 'prepareMidTermProgressReport',
        loadChildren: () => import('./prepare-mid-term-progress-report/prepare-mid-term-progress-report.module').then(m => m.PrepareMidTermProgressReportModule)
      },
      {
        path: 'midTermProgressReport/:data',
        loadChildren: () => import('./mid-term-progress-report/mid-term-progress-report.module').then(m => m.MidTermProgressReportModule)
      },
   
   

     ]
   }
 ];
 
 @NgModule({
   imports: [RouterModule.forChild(routes)],
   exports: [RouterModule]
 })
 export class MidtermreportRoutingModule { }
 