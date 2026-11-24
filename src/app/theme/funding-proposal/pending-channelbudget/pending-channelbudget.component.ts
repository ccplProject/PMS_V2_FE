import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConsoleService } from '@ng-select/ng-select/lib/console.service';
import { DataTableDirective } from 'angular-datatables';
import { Subject, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';

class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
interface SanctionProposal {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  cost: string;
  projectIncharge: string;
  sandate: string;
  channelSignedDocument: string;
  uploadForwordingLetter: string;
  uploadPreSanctionedLetter: string;
  selectDate: string;
}

@Component({
  selector: 'app-pending-channelbudget',
  templateUrl: './pending-channelbudget.component.html',
  styleUrls: ['./pending-channelbudget.component.scss']
})
export class PendingChannelbudgetComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Name", data: "fundingAgency.SHORT_NAME" },
    { title: "Department", data: "fundingAgency.department.NAME" },
    { title: "Scheme name", data: "fundingAgency.scheme.NAME" },
    { title: "Project Title", data: "fundingAgency.PROJECT_NAME" },
    { title: " Funding Agency", data: "fundingAgency.funAjency.NAME" },
    { title: "Duration", data: "fundingAgency.PROJECT_PERIOD" },
    { title: "Cost", data: "fundingAgency.TRAN_AMOUNT" }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).SanctionProposal || [];



  @ViewChild('triggerhide') myDiv: ElementRef<HTMLElement>;

  dtExportButtonOptions: any = {};
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtTrigger: Subject<any> = new Subject();
  mySubscription: Subscription
  page: number = 1;
  //filter variable
  filterData = {};
  url = environment.base_url;
  // Store data from backend
  SanctionProposal: SanctionProposal[];
  NewProposal = []
  savingData: any;
  ProposalData: any;
  editClickHandler
  viewbtn: boolean = true
  editbtn: boolean = true


  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    public router: Router,
  ) { }

  ngOnInit(): void {

    this.dtExportButtonOptions = {
      pagingType: 'full_numbers',
      paging: true,
      pageLength: 10,
      serverSide: true,
      processing: true,

      ajax: (dataTableParameters: any, callback) => {

        dataTableParameters.minNumber = dataTableParameters.start + 1;
        dataTableParameters.maxNumber =
          dataTableParameters.start + dataTableParameters.length;
        let datatableRequestParam: any;
        this.page = dataTableParameters.start / dataTableParameters.length;
        dataTableParameters.columns.forEach(element => {
          if (element.search.value != '') {

            let string = element.search.value;
            this.filterData[element.data] = string;
          } else {

            let getColumnName = element.data;
            let columnValue = element.value;
            if (this.filterData.hasOwnProperty(element.data)) {
              let value = this.filterData[getColumnName];
              if (columnValue != undefined || value != undefined) {
                delete this.filterData[element.data];
              }
            }
          }
        });
        dataTableParameters['filterData'] = this.filterData;
        let data: any = localStorage.getItem('user');
        let result = JSON.parse(data);
        if (result.employee[0].empRole.CODE == 9) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/funding-agencies/hodstatuszero',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {

                    this.NewProposal.push(element);
                  } else {
                    this.NewProposal.push(element);
                  }
                })
                this.SanctionProposal = this.NewProposal
              } else {
                this.SanctionProposal = resp.data
              }
              this.SanctionProposal = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });

        } else if (result.employee[0].empRole.CODE == 7) {
          dataTableParameters['filterData'] = result.department.CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/funding-agencies/hodstatuszero',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  this.SanctionProposal = resp.data;
                })
              } else {
                this.SanctionProposal = resp.data;
              }
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }else if (result.employee[0].empRole.CODE == 6) {
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/funding-agencies/hodstatusone',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  this.SanctionProposal = resp.data;
                })
              } else {
                this.SanctionProposal = resp.data;
              }
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });
        }
      },
      columnDefs: [{
        targets: '_all',
        defaultContent: ""
      }],
      columns: [
        {
          title: 'Action'
        },
        {
          title: 'Name',
          data: 'SHORT_NAME'
        },
        {
          title: 'Department',
          data: 'DEPT_CODE'
        },
        {
          title: 'Scheme name',
          data: 'scheme.NAME'
        },
        {
          title: 'Project Title',
          data: 'PROJECT_NAME'
        },
        {
          title: ' Funding Agency',
          data: 'funAjency.NAME'
        },
        {
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
        {
          title: 'Cost',
          data: 'TRAN_AMOUNT'
        },
      ],
      dom: 'Blrtip',
    };

  }

  viewClickHandler(TRAN_NO) {
   
    this.router.navigateByUrl("/fundingproposal/sanctionApproval/" + TRAN_NO);
  
  }

}
