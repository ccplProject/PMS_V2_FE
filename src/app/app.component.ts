import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { startAmountDisplay } from './shared/amount-display';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'PMS';
  constructor(private router: Router,) { }
  /*
   * NEW: one place that protects all ~28 file-upload fields (none of them checked size/type before).
   * Runs in the capture phase, before the page's own (change) handler, so a rejected file never reaches it.
   */
  private readonly MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB per file
  private readonly BLOCKED_EXT = /.(exe|bat|cmd|com|msi|dll|jar|js|jse|vbs|ps1|sh|php|jsp|asp|aspx|html?|svg)$/i;
  private fileGuard = (ev: Event) => {
    const t = ev.target as HTMLInputElement;
    if (!t || t.tagName !== 'INPUT' || t.type !== 'file' || !t.files) { return; }
    for (const f of Array.from(t.files)) {
      const tooBig = f.size > this.MAX_UPLOAD_BYTES;
      const blocked = this.BLOCKED_EXT.test(f.name);
      if (tooBig || blocked) {
        ev.stopImmediatePropagation();
        t.value = '';
        Swal.fire({ icon: 'error', title: 'File not allowed', text: tooBig ? `"${f.name}" is larger than 10 MB.` : `"${f.name}": this file type is not allowed. Please upload PDF / image / Office documents.` });
        const sizeMb = (f.size / (1024 * 1024)).toFixed(2);
        if (tooBig) {
          Swal.fire({
            icon: 'warning',
            title: 'फाइल मर्यादा ओलांडली!',
            text: `निवडलेली फाइल १० MB पेक्षा मोठी आहे (${sizeMb} MB). कृपया १० MB पेक्षा कमी आकाराची फाइल निवडा.`,
            confirmButtonText: 'ठीक आहे'
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'फाइल प्रकारास परवानगी नाही!',
            text: `"${f.name}": हा फाइल प्रकार स्वीकारला जात नाही. कृपया PDF / Image / Office दस्तऐवज निवडा.`,
            confirmButtonText: 'ठीक आहे'
          });
        }
        return;
      }
    }
  };

  ngOnInit() {
    startAmountDisplay();   // amounts: Indian digit grouping on read-only boxes + a typing hint (display only)
    document.addEventListener('change', this.fileGuard, true);
    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0);
    });
  }

}
