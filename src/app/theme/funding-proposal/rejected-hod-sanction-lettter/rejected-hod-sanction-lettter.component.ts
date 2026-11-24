import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataTableDirective } from 'angular-datatables';
import { Subject, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';

@Component({
  selector: 'app-rejected-hod-sanction-lettter',
  templateUrl: './rejected-hod-sanction-lettter.component.html',
  styleUrls: ['./rejected-hod-sanction-lettter.component.scss']
})
export class RejectedHodSanctionLettterComponent implements OnInit {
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




  @ViewChild("autofocus") myInputField: ElementRef;//input field autofocus
  @ViewChild('triggerhide') myDiv: ElementRef<HTMLElement>;
  dtExportButtonOptions: any = {};
  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtTrigger: Subject<any> = new Subject<any>();

  mySubscription: Subscription
  page: number = 1;
  dtOptions: DataTables.Settings = {};
  url = environment.base_url;
  TableData: any
  constructor(private http: HttpClient,
    private route: ActivatedRoute,
    public router: Router,) { }

  ngOnInit(): void {

    // data table variable
    this.dtOptions = {
      pagingType: "full_numbers",
      pageLength: 5,
      dom: 'ftip'
    };
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    let obj = {
      EMP_CODE: result.EMP_CODE
    }

    this.http
      .post(this.url + "/funding-agencies/hodstatusTwo", obj)
      .subscribe((data1) => {
        this.TableData = data1;

        console.log(data1)

      });

    this.dtTrigger.next(undefined);

  }

  ngAfterViewInit(): void {
    this.dtTrigger.next(undefined);
  }

  viewClickHandler(TRAN_NO) {

    this.router.navigateByUrl("/fundingproposal/sanctionApproval/" + TRAN_NO);

  }

}
