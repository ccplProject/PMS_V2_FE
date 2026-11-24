import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from "../../../../environments/environment";
import { SectionletterService } from '../sectionletter/sectionletter.service';

class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
// For fetching values from backend
interface NewProposalMaster {
  CODE: number,
  NAME: string
}
@Component({
  selector: 'app-statement-of-expenditure',
  templateUrl: './statement-of-expenditure.component.html',
  styleUrls: ['./statement-of-expenditure.component.scss']
})
export class StatementOfExpenditureComponent implements OnInit {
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
    this._service.getDataone(obj).subscribe(data => {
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

    this._service.postDataone(obj).subscribe(data => {
      Swal.fire('Success!', 'Data Added Successfully ! Please Generate Document', 'success');
    })
  }

  path
  urlMap3
  // generate() {
  //   let obj = {
  //     tran_no: this.id
  //   }
  //   this._service.generateone(obj).subscribe(data => {
 
  //     this.path = this.url + '/' + data.pdfdata

  //     this.goToLink(this.path)
  //   })

  // }
  // timer1
  // goToLink(url: string) {
  //   let tab = window.open(url, "_blank");

  //   var timesRun = 0;
  //   var interval = setInterval(function () {
  //     { tab.location.href = url }
  //     timesRun += 1;
  //     if (timesRun === 1) {
  //       clearInterval(interval);
  //     }
  //   }, 1500);
    
  // }
  
  // ngOnDestroy(): void {
  
  // }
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
          ? this._service.generateone(obj)
          : this._service.generateone2(obj);
  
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
  
    goToLink(url: string): void {
      const tab = window.open(url, '_blank');
  
      if (!tab) {
        Swal.fire('Popup blocked', 'Please allow popups for this site', 'warning');
        return;
      }
  
      setTimeout(() => {
        tab.location.href = url;
      }, 500);
    }
  
    BacktoYear(): void {
      this.router.navigateByUrl(
        `/yearlyProgressReport/yearlyProgressReport/${this.id}`
      );
    }
  // BacktoYear() {
  //   this.router.navigateByUrl("/yearlyProgressReport/yearlyProgressReport/" + this.id);

  // }
}
