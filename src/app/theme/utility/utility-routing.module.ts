import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    data: {
      title: 'User Management',
      status: false
    },
    children: [
      {
        path: 'roleDefination',
        loadChildren: () => import('./role-defination/role-defination.module').then(m => m.RoleDefinationModule)
      },
      {
        path: 'roleMaster',
        loadChildren: () => import('./role-master/role-master.module').then(m => m.RoleMasterModule)
      },
      {
        path: 'userDefination',
        loadChildren: () => import('./user-defination/user-defination.module').then(m => m.UserDefinationModule)
      },
      {
        path: 'documentMaster',
        loadChildren: () => import('./document-master/document-master.module').then(m => m.DocumentMasterModule)
      },
      {
        path: 'pageDocumentMapping',
        loadChildren: () => import('./page-document-mapping/page-document-mapping.module').then(m => m.PageDocumentMappingModule)
      },
      {
        path: 'sectionLetter/:data',
        loadChildren: () => import('./sectionletter/sectionletter.module').then(m => m.SectionletterModule)
      },
      {
        path: 'statementOfExpenditure/:data',
        loadChildren: () => import('./statement-of-expenditure/statement-of-expenditure.module').then(m => m.StatementOfExpenditureModule)
      },
      {
        path: 'fundingAgency',
        loadChildren: () => import('./funding-agency/funding-agency.module').then(m => m.FundingAgencyModule)
      },
      {
        path: 'head-master',
        loadChildren: () => import('./head-master/head-master.module').then(m => m.HeadMasterModule)
      },
      {
        path: 'sub_head-master',
        loadChildren: () => import('./sub-head-master/sub-head-master.module').then(m => m.SubHeadMasterModule)
      },
      {
        path: 'document',
        loadChildren: () => import('./document/document.module').then(m => m.DocumentModule)
      },
      {
        path: 'testcomponent',
        loadChildren: () => import('./testComponent/testComponent.module').then(m => m.testComponentModule)
      },
      {
        path: 'department-master',
        loadChildren: () => import('./department-master/department-master.module').then(m => m.DepartmentMasterModule)
      },
      {
        path: 'allownce-master',
        loadChildren: () => import('./allownce-master/allownce-master.module').then(m => m.AllownceMasterModule)
      },
      {
        path: 'scheme-master',
        loadChildren: () => import('./scheme-master/scheme-master.module').then(m => m.SchemeMasterModule)
      },
      {
        path: 'sub-role',
        loadChildren: () => import('./sub-role/sub-role.module').then(m => m.SubRoleModule)
      },
      {
        path: 'mode-of-travel',
        loadChildren: () => import('./mode-of-travel/mode-of-travel.module').then(m => m.ModeOfTravelModule)
      },
      {
        path: 'mode-of-purchase',
        loadChildren: () => import('./mode-of-purchase/mode-of-purchase.module').then(m => m.ModeOfPurchaseModule)
      },



    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UtilityRoutingModule { }
