import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from "../../../../environments/environment";

import { SectionletterService } from './sectionletter.service';
@Component({
  selector: 'app-sectionletter',
  templateUrl: './sectionletter.component.html',
  styleUrls: ['./sectionletter.component.scss']
})
export class SectionletterComponent implements OnInit {
  name = 'ng2-ckeditor';
  mycontent: string;
  log: string = '';
  id
  url = environment.base_url;

  constructor(private _service: SectionletterService,
    private route: ActivatedRoute,
    public sanitizer: DomSanitizer,
    public router: Router,) {


    this.route.params.subscribe(params => {
      this.id = params['data'];
    })


    let id = 1
    let tran_no = this.id
    let obj = [id, tran_no]
    this._service.getData(obj).subscribe(data => {
      this.mycontent = data.content;
    })
  }

  ngOnInit() {

  }

  onChange($event: any): void {
    //
    //this.log += new Date() + "<br />";
  }

  onPaste($event: any): void {
    //this.log += new Date() + "<br />";
  }

  getData() {
    let obj = {
      tran_no: this.id,
      type: 'section-data',
      content: this.mycontent
    }

    this._service.postData(obj).subscribe(data => {
      Swal.fire('Success!', 'Data Added Successfully ! Please Generate Document', 'success');
    })
  }

  path
  urlMap3

 openYearPopup(): void {
    Swal.fire({
      title: 'Generate Report',
      text: 'Which year’s report would you like to generate?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'First Year',
      cancelButtonText: 'Second Year',
      confirmButtonColor: '#0d6efd',
      cancelButtonColor: '#198754'
    }).then(result => {
      if (result.isConfirmed) {
        this.generate('first');
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        this.generate('second');
      }
    });
  }

 
     generate(year: 'first' | 'second'): void {
       const obj = {
         tran_no: this.id,
         year: year
       };
   
       const apiCall =
         year === 'first'
           ? this._service.generate(obj)
           : this._service.generatesecond(obj);
   
       apiCall.subscribe({
         next: (data: any) => {
           this.path = `${this.url}/${data.pdfdata}`;
           this.goToLink(this.path);
         },
         error: () => {
           Swal.fire('Error', 'Failed to generate document', 'error');
         }
       });
     }

  timer1
  goToLink(url: string) {
    let tab = window.open(url, "_blank");

    var timesRun = 0;
    var interval = setInterval(function () {
      { tab.location.href = url }
      timesRun += 1;
      if (timesRun === 1) {
        clearInterval(interval);
      }
      //do whatever here..
    }, 1500);
    // this.timer1 = setInterval(function () { tab.location.href = url }, 1000);
    // clearInterval(timer1);
  }
  // viewImagePreviewdata2(CODE) {

  //   this.urlMap3 = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  // }
  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    // this.mySubscription.unsubscribe();
    //  clearInterval(this.timer1);
  }
  BacktoYear() {
    this.router.navigateByUrl("/yearlyProgressReport/yearlyProgressReport/" + this.id);

  }
}
