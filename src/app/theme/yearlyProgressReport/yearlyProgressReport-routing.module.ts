import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

 
 const routes: Routes = [
   {
     path: '',
     data: {
       title: 'Yearly Progress Report',
       status: false
     },
     children: [

      {
        path: 'prepareYearlyProgressReport',
        loadChildren: () => import('./prepare-yearly-progress-report/prepare-yearly-progress-report.module').then(m => m.PrepareYearlyProgressReportModule)
      },
      {
        path: 'yearlyProgressReport/:data',
        loadChildren: () => import('./yearly-progress-report/yearly-progress-report.module').then(m => m.YearlyProgressReportModule)
      },
    
   

     ]
   }
 ];
 
 @NgModule({
   imports: [RouterModule.forChild(routes)],
   exports: [RouterModule]
 })
 export class YearlyProgressReportRoutingModule { }
 