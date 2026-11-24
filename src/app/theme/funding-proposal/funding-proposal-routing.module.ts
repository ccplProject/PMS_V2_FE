import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Funding Proposal',
      status: false
    },
    children: [

      {
        path: 'pendingforApproval',
        loadChildren: () => import('./pendingfor-approval/pendingfor-approval.module').then(m => m.PendingforApprovalModule)
      },
      {
        path: 'approvedProposal',
        loadChildren: () => import('./approved-proposal/approved-proposal.module').then(m => m.ApprovedProposalModule)
      },

      {
        path: 'approved/:data',
        loadChildren: () => import('./approved/approved.module').then(m => m.ApprovedModule)
      },
      {
        path: 'forwardtoApexBodies/:data',
        loadChildren: () => import('./forwardto-apex-bodies/forwardto-apex-bodies.module').then(m => m.ForwardtoApexBodiesModule)
      },
      {
        path: 'ForwaredToFundingAgency',
        loadChildren: () => import('./forwared-to-funding-agency/forwared-to-funding-agency.module').then(m => m.ForwaredToFundingAgencyModule)
      },
      {
        path: 'pendingfromsanction',
        loadChildren: () => import('./pendingfromsanction/pendingfromsanction.module').then(m => m.PendingfromsanctionModule)
      },
      {
        path: 'sanctionApproval/:data',
        loadChildren: () => import('./sanction-approval/sanction-approval.module').then(m => m.SanctionApprovalModule)
      },
      {
        path: 'sanction/:data',
        loadChildren: () => import('./sanction/sanction.module').then(m => m.SanctionModule)
      },
      {
        path: 'sanctionApproval',
        loadChildren: () => import('./sanction-approval/sanction-approval.module').then(m => m.SanctionApprovalModule)
      },
      // {
      //   path: 'sanctionApprovalsecondyear',
      //   loadChildren: () => import('./sanction-approval/sanction-approval.module').then(m => m.SanctionApprovalModule)
      // },
      {
        path: 'sanctionApprovalsecondyear/:id',
        loadChildren: () => import('./sanction-approval-second-year/sanction-approval-second-year.module').then(m => m.SanctionApprovalSecondYearModule)
      },
      {
        path: 'endorseNTransfer',
        loadChildren: () => import('./endorse-ntransfer/endorse-ntransfer.module').then(m => m.EndorseNTransferModule)
      },
      {
        path: 'rejectFundingAgencyProposal',
        loadChildren: () => import('./reject-funding-agency-proposal/reject-funding-agency-proposal.module').then(m => m.RejectFundingAgencyProposalModule)
      },
      {
        path: 'forwaredtoSanctionApproval',
        loadChildren: () => import('./forwared-to-sanction-approval/forwared-to-sanction-approval.module').then(m => m.ForwaredToSanctionApprovalModule)
      },
      {
        path: 'forwaredtosecondyearSanctionApproval',
        loadChildren: () => import('./forwaredtosecondyear-sanction-approval/forwaredtosecondyear-sanction-approval.module').then(m => m.ForwaredtosecondyearSanctionApprovalModule)
      },
      {
        path: 'printForm/:data',
        loadChildren: () => import('./print-form/print-form.module').then(m => m.PrintFormModule)
      },
      {
        path: 'pendingChannelbudget',
        loadChildren: () => import('./pending-channelbudget/pending-channelbudget.module').then(m => m.PendingChannelbudgetModule)
      },
      {
        path: 'rejectedHodSanctionLettter',
        loadChildren: () => import('./rejected-hod-sanction-lettter/rejected-hod-sanction-lettter.module').then(m => m.RejectedHodSanctionLettterModule)
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FundingProposalRoutingModule { }
