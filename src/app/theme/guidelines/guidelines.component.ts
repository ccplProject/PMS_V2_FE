import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-guidelines',
  templateUrl: './guidelines.component.html',
  styleUrls: ['./guidelines.component.scss']
})
export class GuidelinesComponent implements OnInit {

  isImgPreview:boolean = false
  constructor(public sanitizer: DomSanitizer,) { }

  ngOnInit(): void {
  }


  urlMap: SafeResourceUrl
  viewImagePreviewdata(CODE) {
    debugger
    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(CODE);
  }

}
