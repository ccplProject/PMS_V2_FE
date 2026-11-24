import { ViewChild, Component, OnDestroy, OnInit } from '@angular/core';
import { AdminService } from 'src/app/layout/admin/admin.service';
import { interval } from 'rxjs';  
import { Subject } from 'rxjs';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';
@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss']
})
export class NotificationComponent implements  OnDestroy,OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Sr No" },
    { title: "Message", data: "Message" },
    { title: "Date" }
  ];

  @ViewChild(PmsGridComponent) pmsGrid: PmsGridComponent;

  notificationArray = new Array();
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();

  constructor(private _service: AdminService) { 
    let user  = JSON.parse(localStorage.getItem('user'));

    this._service.getNotification().subscribe(data=>{
      this.notificationArray = [];
      data.forEach(element => {
        if(element.To_dept == user.DPT_CODE || element.To_id == user.EMP_CODE)
        {
          this.notificationArray.push(element);
          this.dtTrigger.next(undefined);
        }
      });
    })
  }

  ngOnInit() {
    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 2
    };
    let user  = JSON.parse(localStorage.getItem('user'));

    const source = interval(3000);  
    const subscribe = source.subscribe(val => {
      // this._service.getNotification().subscribe(data=>{
      //   this.notificationArray = [];
      //   data.forEach(element => {
      //     if(element.To_dept == user.DPT_CODE || element.To_id == user.EMP_CODE)
      //     {
      //       this.notificationArray.push(element);
      //       this.dtTrigger.next(undefined);
      //     }
      //   });
      // })
    }); 
  }

  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
  }
}
