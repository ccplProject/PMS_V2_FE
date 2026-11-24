import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConsoleService } from '@ng-select/ng-select/lib/console.service';
import { DataTableDirective } from 'angular-datatables';
import { Subject, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { ForwardtoApexBodiesService } from '../forwardto-apex-bodies/forwardto-apex-bodies.service';
import { SanctionApprovalService } from '../sanction-approval/sanction-approval.service';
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
  selector: 'app-pendingfromsanction',
  templateUrl: './pendingfromsanction.component.html',
  styleUrls: ['./pendingfromsanction.component.scss']
})
export class PendingfromsanctionComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "fundingAgency.TRAN_NO" },
    { title: "Name", data: "fundingAgency.SHORT_NAME" },
    { title: "Department", data: "fundingAgency.department.NAME" },
    { title: " Funding Agency", data: "fundingAgency.funAjency.NAME" },
    { title: "Scheme name", data: "fundingAgency.scheme.NAME" },
    { title: "Project Title", data: "fundingAgency.PROJECT_NAME" },
    { title: "Duration", data: "fundingAgency.PROJECT_PERIOD" },
    { title: "Project Year", data: "PROJECT_YEAR", render: data => (data.YEAR == 1 ? 'first':'second') },
    { title: "Proposed Amount", data: "fundingAgency.TRAN_AMOUNT" }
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
  constructor(private http: HttpClient,
    private route: ActivatedRoute,
    public router: Router,
    public _ForwardtoApexBodies: ForwardtoApexBodiesService,
    public _SanctionApproval: SanctionApprovalService,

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
        if (result.employee[0].empRole.CODE == 4) {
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
              console.log("response" , resp)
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
        } else if (result.employee[0].empRole.CODE == 6) {
          debugger
          dataTableParameters['filterData'] = result.EMP_CODE
          this.http
            .post<DataTableResponse>(
              this.url + '/funding-agencies/hodstatusone',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  this.SanctionProposal = resp.data;
                  console.log("data ->" , this.SanctionProposal)
                })
              } else {
                this.SanctionProposal = resp.data;
                                  console.log("data1 ->" , this.SanctionProposal)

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
          title: 'Project Number',
          data: 'TRAN_NO'
    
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
          title: ' Funding Agency',
          data: 'funAjency.NAME'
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
          title: 'Duration',
          data: 'PROJECT_PERIOD'
        },
         {
          title: 'Project Year',
          data: 'PROJECT_YEAR'
        },
        {
          title: 'Proposed Amount',
          data: 'TRAN_AMOUNT'
        },
      ],
      dom: 'Blrtip',
    };
  }

  viewClickHandler(data) {
    console.log("data ->" , data)
    if (data.isYear2) {
      this.router.navigate(["/fundingproposal/sanction/" + data.TRAN_NO], { queryParams: { year: 'second' } });
    } else {
      this.router.navigateByUrl("/fundingproposal/sanction/" + data.TRAN_NO);
    }
  }

}
