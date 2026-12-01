import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: '',
    data: {
      title: 'Proposal Permissions',
      status: false
    },
    children: [
      {
        path: 'requestTravelPermission',
        loadChildren: () => import('./request-travel-permission/request-travel-permission.module').then(m => m.RequestTravelPermissionModule)
      },
      {
        path: 'travel/:data',
        loadChildren: () => import('./travel/travel.module').then(m => m.TravelModule)
      },
      {
        path: 'travelPermission/:data',
        loadChildren: () => import('./permission-travel/permission-travel.module').then(m => m.PermissionTravelModule)
      },
      {
        path: 'approvedTavel',
        loadChildren: () => import('./approved-tavel/approved-tavel.module').then(m => m.ApprovedTavelModule)
      },
      {
        path: 'pendingTravelPermissionsApprovalChannel',
        loadChildren: () => import('./pending-travel-permissions-approval-channel/pending-travel-permissions-approval-channel.module').then(m => m.PendingTravelPermissionsApprovalChannelModule)
      },
      {
        path: 'itemPurchasePermission/:data',
        loadChildren: () => import('./item-purchase-permission/item-purchase-permission.module').then(m => m.ItemPurchasePermissionModule)
      },
      {
        path: 'approvedTravelPermission/:data',
        loadChildren: () => import('./approved-travel-permission/approved-travel-permission.module').then(m => m.ApprovedTravelPermissionModule)
      },
      {
        path: 'travelPermission',
        loadChildren: () => import('./travel-permission/travel-permission.module').then(m => m.TravelPermissionModule)
      },
      {
        path: 'requestTravelEstimate',
        loadChildren: () => import('./request-travel-estimate/request-travel-estimate.module').then(m => m.RequestTravelEstimateModule)
      },
      {
        path: 'approvedItemPurchasePermission',
        loadChildren: () => import('./approved-item-purchase-permission/approved-item-purchase-permission.module').then(m => m.ApprovedItemPurchasePermissionModule)
      },
      {
        path: 'fellowshipSalaryApproval',
        loadChildren: () => import('./fellowship-salary-approval/fellowship-salary-approval.module').then(m => m.FellowshipSalaryApprovalModule)
      },
      {
        path: 'requestForItemPurchasePermission',
        loadChildren: () => import('./request-for-item-purchase-permission/request-for-item-purchase-permission.module').then(m => m.RequestForItemPurchasePermissionModule)
      },
      {
        path: 'projectYear',
        loadChildren: () => import('./project-year/project-year.module').then(m => m.ProjectYearModule)
      },
      {
        path: 'pendingItemPermission',
        loadChildren: () => import('./pending-item-permission/pending-item-permission.module').then(m => m.PendingItemPermissionModule)
      },
      {
        path: 'itemPurchasePermissionRequests/:data',
        loadChildren: () => import('./item-purchase-permission-requests/item-purchase-permission-requests.module').then(m => m.ItemPurchasePermissionRequestsModule)
      },
      {
        path: 'item/:data',
        loadChildren: () => import('./item/item.module').then(m => m.ItemModule)
      },
      {
        path: 'pendingItemPurchasePermissionRequests',
        loadChildren: () => import('./pending-item-purchase-permission-requests/pending-item-purchase-permission-requests.module').then(m => m.PendingItemPurchasePermissionRequestsModule)
      },
      {
        path: 'approveItemPurchaseRequests',
        loadChildren: () => import('./approved-item-purchase-request/approved-item-purchase-request.module').then(m => m.ApprovedItemPurchaseRequestModule)
      },
      {
        path: 'pendingTravelPermission',
        loadChildren: () => import('./pending-travel-permission/pending-travel-permission.module').then(m => m.PendingTravelPermissionModule)
      },
      {
        path: 'rejectedTravelPermission',
        loadChildren: () => import('./rejected-travel-permission/rejected-travel-permission.module').then(m => m.RejectedTravelPermissionModule)
      },
      {
        path: 'pendingTravelPermissionApprovalChannel',
        loadChildren: () => import('./pending-item-purchase-permission-requests/pending-item-purchase-permission-requests.module').then(m => m.PendingItemPurchasePermissionRequestsModule)
      },
      {
        path: 'travelExpenseApprovalAccounts',
        loadChildren: () => import('./travel-expense-approval-accounts/travel-expense-approval-accounts.module').then(m => m.TravelExpenseApprovalAccountsModule)
      },
      {
        path: 'travelExpenseApprovedAccounts',
        loadChildren: () => import('./travel-expense-approved-accounts/travel-expense-approved-accounts.module').then(m => m.TravelExpenseApprovedAccountsModule)
      },
      {
        path: 'travelPermissionRequests',
        loadChildren: () => import('./travel-permission-requests/travel-permission-requests.module').then(m => m.TravelPermissionRequestsModule)
      },
      {
        path: 'pendingTravelExpenseApproval',
        loadChildren: () => import('./pending-travel-expense-approval/pending-travel-expense-approval.module').then(m => m.PendingTravelExpenseApprovalModule)
      },
      {
        path: 'pendingItemPermissionApprovalChannel',
        loadChildren: () => import('./pending-for-channel/pending-for-channel.module').then(m => m.PendingForChannelModule)
      },
      // {
      //   path: 'rejectItemPurchasePermissionRequest',
      //   loadChildren: () => import('./rejected-item-purchase-request/rejected-item-purchase-request.module').then(m => m.RejectedItemPurchaseRequestModule)
      // },
      {
        path: 'rejectedItemPurchasePermission',
        loadChildren: () => import('./rejected-item-purchase-permission/rejected-item-purchase-permission.module').then(m => m.RejectedItemPurchasePermissionModule)
      },
      {
        path: 'sanctionBudegetlist/:data',
        loadChildren: () => import('./sanction-budegetlist/sanction-budegetlist.module').then(m => m.SanctionBudegetlistModule)
      },


    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class proposalpermissionsRoutingModule { }