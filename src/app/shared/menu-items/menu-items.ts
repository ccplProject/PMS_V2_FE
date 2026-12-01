import { state } from '@angular/animations';
import { Injectable } from '@angular/core';

export interface BadgeItem {
  type: string;
  value: string;
}

export interface ChildrenItems {
  state: string;
  target?: boolean;
  name: string;
  type?: string;
  id?: number;
  short_label?: string;
  alwaysVisible?: boolean;
  children?: ChildrenItems[];
}

export interface MainMenuItems {
  state: string;
  short_label?: string;
  main_state?: string;
  target?: boolean;
  name: string;
  type: string;
  icon: string;
  id?: number;
  alwaysVisible?: boolean;
  badge?: BadgeItem[];
  children?: ChildrenItems[];
}

export interface Menu {
  label: string;
  main: MainMenuItems[];
}

const MENUITEMS = [
  {
    label: '',
    main: [
      {
        state: 'dashboard',
        short_label: 'D',
        name: 'Dashboard',
        type: 'link',
        icon: 'fa-solid fa-gauge-high',
        id: 1

      },
      {
        state: 'guidelines',
        short_label: 'D',
        name: 'Guidelines',
        type: 'link',
        icon: 'fa-solid fa-book-open',
        id: 2

      },
      {
        state: 'MyProjectProposal',
        short_label: 'D',
        name: 'Project Proposal',
        type: 'sub',
        icon: 'fa-solid fa-file-lines',
        id: 11,
        children: [
          {
            state: 'newProposal',
            short_label: 'D',
            name: 'New Proposal ',
            id: 12,

          },
          {
            state: 'pendingApproval',
            short_label: 'D',
            name: 'Pending Approval',
            id: 13,

          },
          {
            state: 'approvedProposal',
            short_label: 'D',
            name: 'Approved Proposal',
            id: 14,

          },
          {
            state: 'piAllHistory',
            short_label: 'H',
            name: 'PI All History (संपूर्ण इतिहास)',
            id: 704,
            alwaysVisible: true
          },
          {
            state: 'projectProgress',
            short_label: 'P',
            name: 'Detailed Progress & Cash (सविस्तर प्रगती)',
            id: 706,
            alwaysVisible: true
          },
          {
            state: 'deptApproval',
            short_label: 'D',
            name: 'Proposal Pending For Approval',
            id: 15,

          },
          {
            state: 'rejectProposalChannel',
            short_label: 'D',
            name: 'Reject Proposal From Channel',
            id: 16,

          },
          {
            state: 'rejectByHOD',
            short_label: 'D',
            name: 'Reject Proposal From HOD',
            id: 17,

          },

          {
            state: 'hodPendingBudgetDistribution',
            short_label: 'D',
            name: 'Pending Budget Distribution',
            id: 18,
          },
          {
            state: 'deptReject',
            short_label: 'D',
            name: 'Reject Proposal From Table',
            id: 19,

          },
          {
            state: 'rejectProposalChannel',
            short_label: 'D',
            name: 'Reject Proposal From Other Channel',
            id: 20,

          },
        ]
      },

      {
        state: 'fundingproposal',
        short_label: 'D',
        name: 'Funding Proposal',
        type: 'sub',
        icon: 'fa-solid fa-hand-holding-dollar',
        id: 21,
        children: [
          {
            state: 'pendingforApproval',
            short_label: 'D',
            name: 'Pending for Approval',
            id: 22,

          },
          {
            state: 'approvedProposal',
            short_label: 'D',
            name: 'Approved Proposal',
            id: 23,

          },

          {
            state: 'ForwaredToFundingAgency',
            short_label: 'D',
            name: 'Forwared To Funding Agency',
            id: 24,
          },
          {
            state: 'rejectFundingAgencyProposal',
            short_label: 'D',
            name: 'Rejected For Funding Agency',
            id: 25,
          },
          {
            state: 'pendingfromsanction',
            short_label: 'D',
            name: 'Pending Budget Sanction',
            id: 27,
          },
          {
            state: 'rejectedHodSanctionLettter',
            short_label: 'D',
            name: 'Sanction Letter Rejected By Hod',
            id: 28,
          },
        ]
      },
      {
        state: 'sanctionedProjects',
        short_label: 'D',
        name: 'Sanctioned Projects',
        type: 'sub',
        icon: 'fa-solid fa-circle-check',
        id: 31,
        children: [

          {
            state: 'fundSanctionProject',
            short_label: 'D',
            name: 'Funding Sanctioned Projects',
            id: 32,
          },
          {
            state: 'markPaymentReceipt',
            short_label: 'D',
            name: 'Finance Process',
            id: 33,
          },
        ]
      },
      {
        state: 'proposalpermissions',
        short_label: 'D',
        name: 'Proposal & Permissions',
        type: 'sub',
        icon: 'fa-solid fa-user-shield',
        id: 41,
        children: [
          {
            state: 'requestTravelPermission',
            short_label: 'D',
            name: 'Request Travel Permission',
            id: 42,

          },
          {
            state: 'pendingTravelPermission',
            short_label: 'D',
            name: 'Pending Travel Permission',
            id: 43,
          },
          {
            state: 'approvedTavel',
            short_label: 'D',
            name: 'Approved Travel Permission',
            id: 44,

          },
          {
            state: 'rejectedTravelPermission',
            short_label: 'D',
            name: 'Rejected Travel Permission',
            id: 45,
          },
          {
            state: 'travelExpenseApprovalAccounts',
            short_label: 'D',
            name: 'Travel Expense Approval Accounts',
            id: 46,
          },

          {
            state: 'travelPermissionRequests',
            short_label: 'D',
            name: 'Travel Permission Requests',
            id: 47,
          },
          {
            state: 'pendingTravelPermissionsApprovalChannel',
            short_label: 'D',
            name: 'Pending Travel Permissions Approval Channel',
            id: 48,
          },



          {
            state: 'requestForItemPurchasePermission',
            short_label: 'D',
            name: 'Request For Item Purchase Permission',
            id: 49,
          },
          {
            state: 'projectYear',
            short_label: 'D',
            name: 'Close Year 1 / Start Year 2',
            id: 420,
          },
          {
            state: 'pendingItemPermission',
            short_label: 'D',
            name: 'Pending Item Permission',
            id: 411,
          },

          {
            state: 'pendingItemPurchasePermissionRequests',
            short_label: 'D',
            name: 'Pending Item Purchase Permission Requests',
            id: 412,
          },
          {
            state: 'approveItemPurchaseRequests',
            short_label: 'D',
            name: 'Approve Item Purchase Requests',
            id: 413,
          },
          // {
          //   state: 'hodRejectItemPurchasePermission',
          //   short_label: 'D',
          //   name: 'Hod Reject Item Purchase Permission',
          //   id: 414,
          // },


          {
            state: 'rejectedItemPurchasePermission',
            short_label: 'D',
            name: 'Rejected Item Purchase Permission',
            id: 414,
          },
          {
            state: 'pendingItemPermissionApprovalChannel',
            short_label: 'D',
            name: 'Pending Item Permission Approval Channel',
            id: 418,
          },
          // {
          //   state: 'rejectItemPurchasePermissionRequest',
          //   short_label: 'D',
          //   name: 'Reject Puchase Permission Request',
          //   id: 414,

        ]
      },
      {
        state: 'fellowship',
        short_label: 'D',
        name: 'Fellowship',
        type: 'sub',
        icon: 'fa-solid fa-graduation-cap',
        id: 51,
        children: [
          {
            state: 'applyForFellowship',
            short_label: 'D',
            name: 'Apply For Fellowship',
            id: 52,
          },
          {
            state: 'approvedFellowship',
            short_label: 'D',
            name: 'Approved Fellowship',
            id: 53,
          },
          {
            state: 'pendingChannelFellowship',
            short_label: 'D',
            name: 'Pending For Channel Fellowship',
            id: 54,
          },
          {
            state: 'fellowshipSalaryApproval',
            short_label: 'D',
            name: 'Fellowship Salary First Approval',
            id: 55,
          },

          {
            state: 'pendingFellowshipPermission',
            short_label: 'D',
            name: 'Pending Fellowship Permission',
            id: 56,
          },
          {
            state: 'rejectedFellowshipPermission',
            short_label: 'D',
            name: 'Rejected Fellowship Permission',
            id: 57,
          },

          {
            state: 'pendingFirstSalaryRequest',
            short_label: 'D',
            name: 'Pending First Salary Request',
            id: 58,
          },
          {
            state: 'request',
            short_label: 'D',
            name: 'Request For Resignation',
            id: 59,
          },
          {
            state: 'requestSalary',
            short_label: 'D',
            name: 'Request Salary',
            id: 511,
          },
          {
            state: 'pendingSalaryRequest',
            short_label: 'D',
            name: 'Pending Salary Request',
            id: 512,
          },

          {
            state: 'pendingResignationRequest',
            short_label: 'D',
            name: 'Pending Resignation Request',
            id: 513,
          },
          {
            state: 'approvedResignationRequest',
            short_label: 'D',
            name: 'Approved Resignation Request',
            id: 514,
          },
          {
            state: 'PendingFellowshipRequestForApproval',
            short_label: 'D',
            name: 'Pending Fellowship Request For Approval',
            id: 515,
          },
        ]
      },
      {
        state: 'sixMonthlyReport',
        short_label: 'D',
        name: 'Six Monthly Report',
        type: 'sub',
        icon: 'fa-solid fa-calendar-days',
        id: 71,
        children: [
          {
            state: 'prepareSixMonthReport',
            short_label: 'D',
            name: 'Prepare Six Month Report',
            id: 72,
          },
        ]
      },
      {
        state: 'yearlyProgressReport',
        short_label: 'D',
        name: 'Yearly Progress Report',
        type: 'sub',
        icon: 'fa-solid fa-chart-line',
        id: 81,
        children: [
          {
            state: 'prepareYearlyProgressReport',
            short_label: 'D',
            name: 'Prepare Yearly Progress Report',
            id: 82,
          },
        ]
      },
      {
        state: 'midtermreport',
        short_label: 'D',
        name: 'Mid Term Report',
        type: 'sub',
        icon: 'fa-solid fa-chart-column',
        id: 91,
        children: [
          {
            state: 'prepareMidTermProgressReport',
            short_label: 'D',
            name: 'Prepare Mid Term Progress Report',
            id: 92,
          },

        ]
      },
      {
        state: 'finalProjectReport',
        short_label: 'D',
        name: 'Final Project Report',
        type: 'sub',
        icon: 'fa-solid fa-flag-checkered',
        id: 100,
        children: [
          {
            state: 'prepareProjectCompletionReport',
            short_label: 'D',
            name: 'Prepare Project Completion Report',
            id: 101,
          },

        ]
      },
      {
        state: 'misReports',
        short_label: 'M',
        name: 'MIS Reports (अहवाल)',
        type: 'sub',
        icon: 'fa-solid fa-chart-pie',
        id: 700,
        alwaysVisible: true,
        children: [
          {
            state: 'yearwise',
            short_label: 'Y',
            name: 'Year-wise Report (वर्षनिहाय)',
            id: 701,
            alwaysVisible: true
          },
          {
            state: 'schemewise',
            short_label: 'S',
            name: 'Scheme-wise Report (योजनानिहाय)',
            id: 702,
            alwaysVisible: true
          },
          {
            state: 'piwise',
            short_label: 'P',
            name: 'Teacher-wise Report (शिक्षकनिहाय)',
            id: 703,
            alwaysVisible: true
          },
          {
            state: 'piHistory',
            short_label: 'H',
            name: 'PI All History (संपूर्ण इतिहास)',
            id: 704,
            alwaysVisible: true
          },
          {
            state: 'loginwise',
            short_label: 'L',
            name: 'Login-wise Report (लॉगिन निहाय)',
            id: 705,
            alwaysVisible: true
          }
        ]
      },
      {
        state: 'adduser',
        short_label: 'D',
        name: 'User',
        type: 'link',
        icon: 'fa-solid fa-users-gear',

      },
      {
        state: 'utility',
        short_label: 'D',
        name: 'User Management',
        type: 'sub',
        icon: 'fa-solid fa-screwdriver-wrench',
        id: 61,
        children: [
          {
            state: 'roleDefination',
            name: 'Menu Access',
            id: 62,

          },
          {
            state: 'roleMaster',
            name: 'Role Master',
            id: 63,

          },

          {
            state: 'userDefination',
            name: 'Employee',
            id: 65,

          },
          {
            state: 'documentMaster',
            name: 'Role Priority',
            id: 66,

          },
          {
            state: 'pageDocumentMapping',
            name: 'Document Mapping',
            id: 67,

          },
          {
            state: 'fundingAgency',
            name: 'Funding Agency',
            id: 68,
          },
          {
            state: 'department-master',
            name: 'Department Master',
            id: 69,
          },
          {
            state: 'allownce-master',
            name: 'Allownce Master',
            id: 611,
          },
          {
            state: 'scheme-master',
            name: 'Scheme Master',
            id: 612,
          },
          {
            state: 'head-master',
            name: 'Head Master',
            id: 613,

          },
          {
            state: 'sub_head-master',
            name: 'Sub Head Master',
            id: 614,

          },
          {
            state: 'document',
            name: 'Document ',
            id: 615,

          },
          {
            state: 'mode-of-travel',
            name: 'Mode of Travel Master',
            id: 616,

          },
          {
            state: 'mode-of-purchase',
            name: 'Mode of Purchase Master',
            id: 617,

          },
        ]
      },
    ],
  },


];

@Injectable()
export class MenuItems {
  getAll(): Menu[] {
    return MENUITEMS;
  }

  /**
   * Returns a fresh, role-filtered copy of MENUITEMS without mutating the shared source definition,
   * so switching roles/users within the SPA never inherits stale or deleted menu items.
   */
  getFilteredMenus(allowedIds: Set<number> | number[]): Menu[] {
    const allowed = allowedIds instanceof Set ? allowedIds : new Set<number>(allowedIds || []);
    const isAllowed = (item: any, parentAlways = false) =>
      parentAlways || !!item?.alwaysVisible || (item?.id != null && allowed.has(Number(item.id)));

    const filterNodes = (nodes: any[], parentAlways = false): any[] =>
      (nodes || [])
        .filter(node => isAllowed(node, parentAlways))
        .map(node => {
          const nodeAlways = parentAlways || !!node?.alwaysVisible;
          return Array.isArray(node.children)
            ? { ...node, children: filterNodes(node.children, nodeAlways) }
            : { ...node };
        });

    return (MENUITEMS as unknown as Menu[]).map(section => ({
      ...section,
      main: filterNodes(section.main)
    }));
  }
}
