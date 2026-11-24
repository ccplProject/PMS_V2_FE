import { Injectable } from '@angular/core';
import { TreeviewItem } from 'ngx-treeview';
import { Observable, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';
import { HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class RoleDefinationService {

  url = environment.base_url;
  constructor(private http: HttpClient) { }

  addNewRoleHasPermission(data): Observable<any> {
    return this.http.post(this.url + '/user-defination/insert_role_permission', data).pipe();
  }

  updateNewRoleHasPermission(data): Observable<any> {
    return this.http.post(this.url + '/user-defination/update_role_permission', data).pipe();
  }

  getRoleMenuList(): Observable<any> {
    return this.http.post(this.url + '/user-defination/RoleMenuList', {}).pipe()
  }

  getBooks(): TreeviewItem[] {

    const DashboardMenu = new TreeviewItem({
      text: 'Dashboard', value: 1, checked: true,
    })

    const GuidelinesMenu = new TreeviewItem({
      text: 'Guidelines', value: 2, checked: false,
    })

    const projectProposalMenu = new TreeviewItem({
      text: 'Project Proposal', value: 11, checked: false, children: [
        { text: 'New Proposal', value: 12, checked: false },
        { text: 'Pending Approval', value: 13, checked: false },
        { text: 'Approved Proposal', value: 14, checked: false },
        { text: 'Proposal Pending For Approval', value: 15, checked: false },
        { text: 'Reject Proposal From Channel', value: 16, checked: false },
        { text: 'Reject Proposal From HOD', value: 17, checked: false },
        { text: 'Pending Budget Distribution', value: 18, checked: false },
        { text: 'Reject Proposal From Table', value: 19, checked: false },
        { text: 'Reject Proposal From Other Channel', value: 20, checked: false },
      ]
    });
    const fundingProposalMenu = new TreeviewItem({
      text: 'Funding Proposal', value: 21, checked: false, children: [
        { text: 'Pending for Approval', value: 22, checked: false },
        { text: 'Approved Proposal', value: 23, checked: false },
        { text: 'Forwared To Funding Agency', value: 24, checked: false },
        { text: 'Rejected For Funding Agency', value: 25, checked: false },
        { text: 'Upload Sanction Letter', value: 26, checked: false },
        { text: 'Pending Budget Sanction', value: 27, checked: false },
        { text: 'Sanction Letter Rejected By Hod', value: 28, checked: false },
      ]
    });
    const sanctionedProjectsMenu = new TreeviewItem({
      text: 'Sanctioned Projects', value: 31, checked: false, children: [

        { text: 'Funding Sanctioned Projects', value: 32, checked: false },
        { text: 'Finance Process', value: 33, checked: false },
      ]
    });
    const proposalPermissionsMenu = new TreeviewItem({
      text: 'Proposal Permissions', value: 41, checked: false, children: [
        { text: 'Request Travel Permission', value: 42, checked: false },
        { text: 'Pending Travel Permission', value: 43, checked: false },
        { text: 'Approved Travel Permission', value: 44, checked: false },
        { text: 'Rejected Travel Permission', value: 45, checked: false },
        { text: 'Travel Expense Approval Accounts', value: 46, checked: false },
        { text: 'Travel Permission Requests', value: 47, checked: false },
        { text: 'Pending Travel Permissions Approval Channel', value: 48, checked: false },

        { text: 'Request For Item Purchase Permission', value: 49, checked: false },
        { text: 'Pending Item Permission', value: 411, checked: false },

        { text: 'Pending Item Purchase Permission Requests', value: 412, checked: false },

        { text: 'Approve Item Purchase Requests', value: 413, checked: false },
        { text: 'Request For Item Purchase Permission', value: 414, checked: false },
        { text: 'Pending Item Purchase Permission Requests', value: 416, checked: false },
        { text: 'Approve Item Purchase Requests', value: 417, checked: false },
        { text: 'Pending Item Permission Approval Channel', value: 418, checked: false },
      ]
    });
    const fellowshipMenu = new TreeviewItem({
      text: 'Fellowship', value: 51, checked: false, children: [
        { text: 'Apply For Fellowship', value: 52, checked: false },
        { text: 'Approved Fellowship', value: 53, checked: false },
        { text: 'Pending For Channel Fellowship', value: 54, checked: false },
        { text: 'Fellowship Salary First Approval', value: 55, checked: false },
        { text: 'Pending Fellowship Permission', value: 56, checked: false },
        { text: 'Rejected Fellowship Permission', value: 57, checked: false },
        { text: 'Pending First Salary Request', value: 58, checked: false },
        { text: 'Request For Resignation', value: 59, checked: false },
        { text: 'Request Salary', value: 511, checked: false },
        { text: 'Pending Salary Request', value: 512, checked: false },
        { text: 'Pending Resignation Request', value: 513, checked: false },
        { text: 'Approved Resignation Request', value: 514, checked: false },
        { text: 'Pending Fellowship Request For Approval', value: 515, checked: false },
      ]
    });

    const utilityMenu = new TreeviewItem({
      text: 'User Management', value: 61, checked: false, children: [
        { text: 'Menu Access', value: 62, checked: false },
        { text: 'Role Master', value: 63, checked: false },
        { text: 'Sub Role Master', value: 64, checked: false },
        { text: 'Employee', value: 65, checked: false },
        { text: 'Role Priority', value: 66, checked: false },
        { text: 'Document Mapping', value: 67, checked: false },
        { text: 'Funding Agency', value: 68, checked: false },
        { text: 'Department Master', value: 69, checked: false },
        { text: 'Allownce Master', value: 611, checked: false },
        { text: 'Scheme Master', value: 612, checked: false },
        { text: 'Head Master', value: 613, checked: false },
        { text: 'Sub Head Master', value: 614, checked: false },
        { text: 'Document', value: 615, checked: false },
        { text: 'Mode of Travel Master', value: 616, checked: false },
        { text: 'Mode of Purchase Master', value: 617, checked: false },
      ]
    });
    const sixMonthlyReportMenu = new TreeviewItem({
      text: 'Six Monthly Report', value: 71, checked: false, children: [
        { text: 'Prepare Six Month Report', value: 72, checked: false },
      ]
    });
    const yearlyProgressReportMenu = new TreeviewItem({
      text: 'Yearly Progress Report', value: 81, checked: false, children: [
        { text: 'Prepare Yearly Progress Report', value: 82, checked: false },
      ]
    });
    const midTermReportMenu = new TreeviewItem({
      text: 'Prepare Mid Term ProgressReport', value: 91, checked: false, children: [
        { text: 'Prepare Mid Term ProgressReport', value: 92, checked: false },
      ]
    });
    const finalProjectReportMenu = new TreeviewItem({
      text: 'Final Project Report', value: 100, checked: false, children: [
        { text: 'Prepare Project Completion Report', value: 101, checked: false },
      ]
    });

    return [
      DashboardMenu,
      GuidelinesMenu,
      projectProposalMenu,
      fundingProposalMenu,
      sanctionedProjectsMenu,
      proposalPermissionsMenu,
      fellowshipMenu,
      sixMonthlyReportMenu,
      yearlyProgressReportMenu,
      midTermReportMenu,
      finalProjectReportMenu,
      utilityMenu
    ];
  }

  // For append data
  getFormData(id: any): Observable<any> {
    return this.http.get(this.url + '/user-defination/editRolePermissiomn/edit/' + id).pipe();
  }
}
