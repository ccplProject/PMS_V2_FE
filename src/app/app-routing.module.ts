import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './layout/admin/admin.component';
import { AuthComponent } from './layout/auth/auth.component';
const routes: Routes = [


  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: '/auth/login/simple',
        pathMatch: 'full'
      },
     

      {
        path: 'dashboard',
        loadChildren: () => import('./theme/paymentdashboard/dashboard.module').then(m => m.DashboardModule)
      },
      {
        path: 'misReports',
        loadChildren: () => import('./theme/mis-reports/mis-reports.module').then(m => m.MisReportsModule)
      },
      {
        path: 'guidelines',
        loadChildren: () => import('./theme/guidelines/guidelines.module').then(m => m.GuidelinesModule)
      },

      {
        path: 'MyProjectProposal',
        loadChildren: () => import('./theme/my-project-proposal/my-project-proposal.module').then(m => m.MyProjectProposalModule)
      },
      {
        path: 'fundingproposal',
        loadChildren: () => import('./theme/funding-proposal/funding-proposal.module').then(m => m.FundingProposalModule)
      },
      {
        path: 'sanctionedProjects',
        loadChildren: () => import('./theme/sanctionedProjects/sanctionedProjects.module').then(m => m.SanctionedProjectsModule)
      },
      {
        path: 'proposalpermissions',
        loadChildren: () => import('./theme/proposalpermissions/proposalpermissions.module').then(m => m.proposalpermissionsModule)
      },
      {
        path: 'fellowship',
        loadChildren: () => import('./theme/fellowship/fellowship.module').then(m => m.fellowshipModule)
      },
      {
        path: 'sixMonthlyReport',
        loadChildren: () => import('./theme/sixMonthlyReport/SixMonthlyReport.module').then(m => m.SixMonthlyReportModule)
      },
      {
        path: 'yearlyProgressReport',
        loadChildren: () => import('./theme/yearlyProgressReport/yearlyProgressReport.module').then(m => m.YearlyProgressReportModule)
      },
      {
        path: 'midtermreport',
        loadChildren: () => import('./theme/midtermreport/midtermreport.module').then(m => m.MidtermreportModule)
      },
      {
        path: 'finalProjectReport',
        loadChildren: () => import('./theme/finalProjectReport/finalProjectReport.module').then(m => m.FinalProjectReportModule)
      },
      {
        path: 'adduser',
        loadChildren: () => import('./theme/adduser/adduser.module').then(m => m.AdduserModule)
      },
      {
        path: 'utility',
        loadChildren: () => import('./theme/utility/utility.module').then(m => m.UtilityModule)
      },

      
      /*{
        path: 'animations',
        loadChildren: () => import('./theme/ui-elements/animation/animation.module').then(m => m.AnimationModule)
      },*/
      
   
    ]
  },
  {
    path: '',
    component: AuthComponent,
    children: [
      {
        path: 'auth',
        loadChildren: () => import('./theme/auth/auth.module').then(m => m.AuthModule)
      },
    
    ]
  },
  { path: 'my-feature', loadChildren: () => import('./theme/funding-proposal/forwaredtosecondyear-sanction-approval/forwaredtosecondyear-sanction-approval.module').then(m => m.ForwaredtosecondyearSanctionApprovalModule) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
