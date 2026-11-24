import { HttpClient } from '@angular/common/http';
import { ViewChild, Component, OnInit } from '@angular/core';
import { UntypedFormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { ApprovedProposalService } from '../../my-project-proposal/approved-proposal/approved-proposal.service';
import { ForwardtoApexBodiesService } from '../forwardto-apex-bodies/forwardto-apex-bodies.service';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';


class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
interface NewProposalMaster {
  CODE: number,
  NAME: string
}
@Component({
  selector: 'app-forwared-to-funding-agency',
  templateUrl: './forwared-to-funding-agency.component.html',
  styleUrls: ['./forwared-to-funding-agency.component.scss']
})
export class ForwaredToFundingAgencyComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Project Number", data: "TRAN_NO" },
    { title: "Name", data: "SHORT_NAME" },
    { title: "Department", data: "department.NAME" },
    { title: "Funding Agency", data: "funAjency.NAME" },
    { title: "Scheme name", data: "scheme.NAME" },
    { title: "Project Title", data: "PROJECT_NAME" },
    { title: "Duration", data: "PROJECT_PERIOD" },
    { title: "Proposed Amount", data: "TRAN_AMOUNT" }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {
    this.NewProposal = [];
    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).NewProposalMaster || [];
  @ViewChild(PmsGridComponent) pmsGrid: PmsGridComponent;


  page: number = 1;
  NewProposalMaster: NewProposalMaster[];
  filterData = {};
  url = environment.base_url;
  // Variables for hide/show add and update button
  showButton: boolean = true;
  updateShow: boolean = false;
  newbtnShow: boolean = false;
  //variable to get Id to update
  updateID: number = 0;
  selectedDuration: number;
  NewProposal = []
  dtExportButtonOptions: any = {};

  constructor(private http: HttpClient,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private _ForwardtoApexBodies: ForwardtoApexBodiesService) { }

  ngOnInit(): void {
    // datatable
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
              this.url + '/proposal/alloChannelEMP',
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
                this.NewProposalMaster = this.NewProposal
              } else {
                this.NewProposalMaster = resp.data
              }
              this.NewProposalMaster = resp.data;
              callback({
                recordsTotal: resp.recordsTotal,
                recordsFiltered: resp.recordsTotal,
                data: []
              });
            });

        } else {
          this.http
            .post<DataTableResponse>(
              this.url + '/proposal/fundingStatusZero',
              dataTableParameters
            ).subscribe(resp => {
              if (resp.data.length != 0) {
                resp.data.forEach(element => {
                  if (element.EMP_CODE == result.EMP_CODE) {
                    this.NewProposalMaster = resp.data;
                  } else {
                    this.NewProposalMaster = resp.data;
                  }
                })
              } else {
                this.NewProposalMaster = resp.data;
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
          title: 'Funding Agency',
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
          title: 'Proposed Amount',
          data: 'TRAN_AMOUNT'
        },
      ],
      dom: 'Blrtip',
     };
   }


  viewClickHandler(data: any) {
    debugger
    console.log("Data ->>", data)
    if (data.isYear2) {
      let Tran_No = data && data.TRAN_NO ? data.TRAN_NO : data;

      this.router.navigate(["/fundingproposal/sanctionApproval/" + Tran_No], { queryParams: { year: 'second' } });
    } else {
      let Tran_No = data && data.TRAN_NO ? data.TRAN_NO : data;
      this._ForwardtoApexBodies.pendingfundagency().subscribe(resp => {
        if (resp.find(ob => ob['TRAN_NO'] == Tran_No)) {
          Swal.fire('Info', 'Proposal Already Forward for Funding Agency', 'info')
        } else {
          this.router.navigateByUrl("/fundingproposal/forwardtoApexBodies/" + Tran_No);
        }
      })
    }
  }

}
