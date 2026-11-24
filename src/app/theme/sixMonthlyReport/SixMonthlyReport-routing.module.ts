import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

 
 const routes: Routes = [
   {
     path: '',
     data: {
       title: 'Six Monthly Report',
       status: false
     },
     children: [

      {
        path: 'prepareSixMonthReport',
        loadChildren: () => import('./prepare-six-month-report/prepare-six-month-report.module').then(m => m.PrepareSixMonthReportModule)
      },
      {
        path: 'sixMonthReport/:data',
        loadChildren: () => import('./six-month-report/six-month-report.module').then(m => m.SixMonthReportModule)
      },
      // {
      //   path: 'newProposal',
      //   loadChildren: () => import('./new-proposal/new-proposal.module').then(m => m.NewProposalModule)
      // },
      //  {
      //    path: 'pendingApproval',
      //    loadChildren: () => import('./pending-approval/pending-approval.module').then(m => m.PendingApprovalModule)
      //  },
   

     ]
   }
 ];
 
 @NgModule({
   imports: [RouterModule.forChild(routes)],
   exports: [RouterModule]
 })
 export class SixMonthlyReportRoutingModule { }
 