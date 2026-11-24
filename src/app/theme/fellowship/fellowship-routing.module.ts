import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Fellowship',
      status: false
    },
    children: [

      {
        path: 'applyForFellowship',
        loadChildren: () => import('./apply-for-fellowship/apply-for-fellowship.module').then(m => m.ApplyForFellowshipModule)
      },
      {
        path: 'FellowForm/:data',
        loadChildren: () => import('./fellow-form/fellow-form.module').then(m => m.FellowFormModule)
      },
      {
        path: 'FellowApprove/:data',
        loadChildren: () => import('./fellow-approve/fellow-approve.module').then(m => m.FellowApproveModule)
      },

      {
        path: 'approvedFellowship',
        loadChildren: () => import('./approved-fellowship/approved-fellowship.module').then(m => m.ApprovedFellowshipModule)
      },
      {
        path: 'fellowshipRequest',
        loadChildren: () => import('./fellowship-request/fellowship-request.module').then(m => m.FellowshipRequestModule)
      },
      {
        path: 'fellowshipSalaryApproval',
        loadChildren: () => import('./fellowship-salary-approval/fellowship-salary-approval.module').then(m => m.FellowshipSalaryApprovalModule)
      },
      {
        path: 'pendingFellowshipPermission',
        loadChildren: () => import('./pending-fellowship-permission/pending-fellowship-permission.module').then(m => m.PendingFellowshipPermissionModule)
      },
      {
        path: 'rejectedFellowshipPermission',
        loadChildren: () => import('./rejected-fellowship-permission/rejected-fellowship-permission.module').then(m => m.RejectedFellowshipPermissionModule)
      },
      {
        path: 'requestFirstSalary/:data',
        loadChildren: () => import('./request-first-salary/request-first-salary.module').then(m => m.RequestFirstSalaryModule)
      },
      {
        path: 'pendingFirstSalaryRequest',
        loadChildren: () => import('./pending-first-salary-request/pending-first-salary-request.module').then(m => m.PendingFirstSalaryRequestModule)
      },
      {
        path: 'request',
        loadChildren: () => import('./request/request.module').then(m => m.RequestModule)
      },
      {
        path: 'requestSalary',
        loadChildren: () => import('./request-salary/request-salary.module').then(m => m.RequestSalaryModule)
      },
      {
        path: 'pendingSalaryRequest',
        loadChildren: () => import('./pending-salary-request/pending-salary-request.module').then(m => m.PendingSalaryRequestModule)
      },
      {
        path: 'resignation/:data',
        loadChildren: () => import('./resignation/resignation.module').then(m => m.ResignationModule)
      },
      {
        path: 'pendingResignationRequest',
        loadChildren: () => import('./pending-resignation-request/pending-resignation-request.module').then(m => m.PendingresignationRequestModule)
      },
      {
        path: 'approvedResignationRequest',
        loadChildren: () => import('./approved-resignation-request/approved-resignation-request.module').then(m => m.ApprovedResignationrequestModule)
      },
   
      {
        path: 'updateFellow/:data',
        loadChildren: () => import('./update-fellow/update-fellow.module').then(m => m.UpdateFellowModule)
      },
      {
        path: 'PendingFellowshipRequestForApproval',
        loadChildren: () => import('./pending-fellowship-request-for-approval/pending-fellowship-request-for-approval.module').then(m => m.PendingFellowshipRequestForApprovalModule)
      },
      {
        path: 'FirstPaymentForm/:data',
        loadChildren: () => import('./first-payment-form/first-payment-form.module').then(m => m.FirstPaymentFormModule)
      },
      {
        path: 'fellowshipAnotherSalary/:data',
        loadChildren: () => import('./fellowship-another-salary/fellowship-another-salary.module').then(m => m.FellowshipAnotherSalaryModule)
      },
      {
        path: 'pendingChannelFellowship',
        loadChildren: () => import('./pending-channel-fellowship/pending-channel-fellowship.module').then(m => m.PendingChannelFellowshipModule)
      },
     

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class fellowshipRoutingModule { }
