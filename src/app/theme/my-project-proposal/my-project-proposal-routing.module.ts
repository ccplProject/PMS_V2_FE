import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [

  {
    path: '',
    data: {
      title: 'Project Proposal',
      status: false
    },
    children: [

      {
        path: 'approvedProposal',
        loadChildren: () => import('./approved-proposal/approved-proposal.module').then(m => m.ApprovedProposalModule)
      },
      {
        path: 'piAllHistory',
        loadChildren: () => import('./pi-all-history/pi-all-history.module').then(m => m.PiAllHistoryModule)
      },
      {
        path: 'projectProgress',
        loadChildren: () => import('./project-progress/project-progress.module').then(m => m.ProjectProgressModule)
      },
      {
        path: 'newProposal',
        loadChildren: () => import('./new-proposal/new-proposal.module').then(m => m.NewProposalModule)
      },
      {
        path: 'deptReject',
        loadChildren: () => import('./dept-rejected-proposal/dept-rejected-proposal.module').then(m => m.DeptRejectedProposalModule)
      },
      {
        path: 'newProposal/:data',
        loadChildren: () => import('./new-proposal/new-proposal.module').then(m => m.NewProposalModule)
      },

      {
        path: 'pendingApproval',
        loadChildren: () => import('./pending-approval/pending-approval.module').then(m => m.PendingApprovalModule)
      },
      {
        path: 'deptApproval',
        loadChildren: () => import('./dept-approval/dept-approval.module').then(m => m.DeptApprovalModule)
      },
      {
        path: 'pendingProposalChannel',
        loadChildren: () => import('./pending-proposal-channel/pending-proposal-channel.module').then(m => m.PendingProposalChannelModule)
      },
      {
        path: 'rejectProposalChannel',
        loadChildren: () => import('./reject-proposal-channel/reject-proposal-channel.module').then(m => m.RejectProposalChannelModule)
      },
      {
        path: 'rejectByHOD',
        loadChildren: () => import('./rejected-by-hod/rejected-by-hod.module').then(m => m.RejectedByHodModule)
      },
      {
        path: 'rejectByTable',
        loadChildren: () => import('./reject-by-table/reject-by-table.module').then(m => m.RejectByTableModule)
      },
      {
        path: 'hodPendingBudgetDistribution',
        loadChildren: () => import('./hod-pending-budget-distribution/hod-pending-budget-distribution.module').then(m => m.HodPendingBudgetDistributionModule)
      },
      {
        path: 'hodApproveBudgetDistribution',
        loadChildren: () => import('./hod-approve-budget-distribution/hod-approve-budget-distribution.module').then(m => m.HodApproveBudgetDistributionModule)
      },
      {
        path: 'budgetDistribution/:data',
        loadChildren: () => import('./budget-distribution-process/budget-distribution-process.module').then(m => m.BudgetDistributionProcessModule)
      },
      {
        path: 'pendingBudgetChannel',
        loadChildren: () => import('./pending-budget-channel/pending-budget-channel.module').then(m => m.PendingBudgetChannelModule)
      },


    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MyProjectProposalRoutingModule { }
