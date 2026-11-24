import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

 
 const routes: Routes = [
   {
     path: '',
     data: {
       title: 'Sanctioned Projects',
       status: false
     },
     children: [

      {
        path: 'OpenBudgetHead/:data',
        loadChildren: () => import('./open-budget-head/open-budget-head.module').then(m => m.OpenBudgetHeadModule)
      },
      {
        path: 'markPayment/:data',
        loadChildren: () => import('./mark-payment/mark-payment.module').then(m => m.MarkPaymentModule)
      },
      {
        path: 'fundSanctionProject',
        loadChildren: () => import('./fund-sanction-project/fund-sanction-project.module').then(m => m.FundSanctionProjectModule)
      },
      {
        path: 'markPaymentReceipt',
        loadChildren: () => import('./mark-payment-receipt/mark-payment-receipt.module').then(m => m.MarkPaymentReceiptModule)
      },
    //    {
    //      path: 'forwardtoApexBodies',
    //      loadChildren: () => import('./forwardto-apex-bodies/forwardto-apex-bodies.module').then(m => m.ForwardtoApexBodiesModule)
    //    },
       
    //   {
    //     path: 'sanctionApproval',
    //     loadChildren: () => import('./sanction-approval/sanction-approval.module').then(m => m.SanctionApprovalModule)
    //   },
    //   {
    //     path: 'endorseNTransfer',
    //     loadChildren: () => import('./endorse-ntransfer/endorse-ntransfer.module').then(m => m.EndorseNTransferModule)
    //   },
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
 export class SanctionedProjectsRoutingModule { }
 