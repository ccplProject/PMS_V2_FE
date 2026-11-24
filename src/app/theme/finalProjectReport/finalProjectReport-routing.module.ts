import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

 
 const routes: Routes = [
   {
     path: '',
     data: {
       title: 'Final Project Report',
       status: false
     },
     children: [

      {
        path: 'prepareProjectCompletionReport',
        loadChildren: () => import('./prepare-project-completion-report/prepare-project-completion-report.module').then(m => m.PrepareProjectCompletionReportModule)
      },
      {
        path: 'finalProjectCompletionReport/:data',
        loadChildren: () => import('./final-project-completion-report/final-project-completion-report.module').then(m => m.FinalProjectCompletionReportModule)
      },
   

     ]
   }
 ];
 
 @NgModule({
   imports: [RouterModule.forChild(routes)],
   exports: [RouterModule]
 })
 export class FinalProjectReportRoutingModule { }
 