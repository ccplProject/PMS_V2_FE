import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import Swal from 'sweetalert2';
import { first } from 'rxjs/operators';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { DocumentDropdownService } from '../../../shared/Dropdown/DocumentDropdown.service';
import { FinalProjectCompletionReportService } from './final-project-completion-report.service';
import { withFileToken } from 'src/app/shared/file-url';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-final-project-completion-report',
  templateUrl: './final-project-completion-report.component.html',
  styleUrls: ['./final-project-completion-report.component.scss']
})
export class FinalProjectCompletionReportComponent implements OnInit, AfterViewInit {
  @ViewChild('autofocus') myInputField: ElementRef;
  @Input() childMessage: string;

  url = environment.base_url;
  angForm: UntypedFormGroup;
  formSubmitted = false;
  submitting = false;

  showButton: boolean = true;
  updateID: number = 0;
  id: any;
  loading: boolean = false;

  documentMaster: any[] = [];
  isImgPreview: boolean = false;
  selectedImagePreview: string = '';
  urlMap: SafeResourceUrl;

  imageObject: any[] = [];
  selectedImgArrayDetails: any[] = [];
  pendingFileReads: number = 0;

  selectedDuration: any;
  departmentname: any[] = [];
  schemename: any[] = [];
  fundAgencyname: any[] = [];
  ngDepartment: any = null;
  ngschemename: any = null;
  ngfundAgency: any = null;
  financeYear: string = '';

  proposalData: any = null;
  readiness: any = null;
  payments: any[] = [];
  yearlyReports: any[] = [];
  finalReports: any[] = [];

  showPdfModal: boolean = false;
  isGeneratingPdf: boolean = false;
  currentDate: Date = new Date();

  constructor(
    private _finalReport: FinalProjectCompletionReportService,
    private fb: UntypedFormBuilder,
    private route: ActivatedRoute,
    public sanitizer: DomSanitizer,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _SchemeDropdown: SchemeDropdownService,
    public _FundingAgencyDropdown: FundingAgencyDropdownService,
    public _documentDropdown: DocumentDropdownService,
    public router: Router,
  ) { }

  ngOnInit(): void {
    this.createForm();

    this.route.params.subscribe(params => {
      this.id = params['data'];
      const targetId = this.id !== undefined ? this.id : this.childMessage;
      if (targetId !== undefined && targetId !== null) {
        this.loadCompletionStatus(targetId);
      }
    });

    this._DepartmentDropdown.getdepartmentList().pipe(first()).subscribe((data) => {
      this.departmentname = data || [];
    });
    this._SchemeDropdown.getschemeList().pipe(first()).subscribe((data) => {
      this.schemename = data || [];
    });
    this._FundingAgencyDropdown.getfundingAgencyList().pipe(first()).subscribe((data) => {
      this.fundAgencyname = data || [];
    });

    this._documentDropdown.getDocumentList().pipe(first()).subscribe((data) => {
      // TRAN_TYPE 10 in pagedocmapping maps to FINAL PROJECT REPORT (DOC_CODE 16)
      const finalDocs = (data || []).filter(el => Number(el.name) === 10);
      if (finalDocs.length > 0) {
        this.documentMaster = finalDocs;
      } else {
        this.documentMaster = [
          { label: 'FINAL PROJECT REPORT (Final UC / Audited Statement / Completion Summary)', value: 16, name: 10 }
        ];
      }
    }, () => {
      this.documentMaster = [
        { label: 'FINAL PROJECT REPORT (Final UC / Audited Statement / Completion Summary)', value: 16, name: 10 }
      ];
    });
  }

  ngAfterViewInit(): void { }

  createForm(): void {
    const sysDate = new Date();
    const year = sysDate.getFullYear();
    const month = sysDate.getMonth();
    const finYear = month > 2 ? year : year - 1;
    this.financeYear = `${finYear}-${finYear + 1}`;
    const todayIso = sysDate.toISOString().substring(0, 10);

    this.angForm = this.fb.group({
      name: [''],
      department: [''],
      schemeName: [''],
      projectTitle: [''],
      fundAgency: [''],
      duration: [''],
      proposedAmt: [''],
      SanctionedAmount: [''],
      ReceivedAmount: [''],
      ExpenditureDone: [''],
      UsableBalance: [''],
      finanaceYear: [this.financeYear],
      completionDate: [todayIso],
      achievementSummary: [''],
      remarks: ['']
    });
  }

  counter(i: number) {
    return new Array(i);
  }

  loadCompletionStatus(TRAN_NO: any): void {
    if (!TRAN_NO) return;
    this.loading = true;
    this._finalReport.getCompletionStatus(TRAN_NO).subscribe({
      next: (res) => {
        const p = res?.proposal || {};
        const rd = res?.readiness || {};
        this.proposalData = p;
        this.readiness = rd;
        this.payments = res?.payments || [];
        this.yearlyReports = res?.yearlyReports || [];
        this.finalReports = res?.finalReports || [];
        this.updateID = Number(p.TRAN_NO || TRAN_NO);

        const latestFinal = this.finalReports[0] || null;
        this.selectedDuration = p.PROJECT_PERIOD;
        this.angForm.patchValue({
          name: p.SHORT_NAME || '',
          department: p.DEPT_CODE || null,
          schemeName: p.SCHEME_CODE || null,
          projectTitle: p.PROJECT_NAME || '',
          fundAgency: p.AGENCY_CODE || null,
          duration: p.PROJECT_PERIOD || '',
          proposedAmt: Number(p.TRAN_AMOUNT || 0).toFixed(2),
          SanctionedAmount: Number(rd.totalSanctioned || 0).toFixed(2),
          ReceivedAmount: Number(rd.totalReceived || 0).toFixed(2),
          ExpenditureDone: Number(rd.totalExpenditure || 0).toFixed(2),
          UsableBalance: Number(rd.unspentBalance || 0).toFixed(2),
          finanaceYear: latestFinal?.FINANCIAL_YEAR || this.financeYear,
          completionDate: latestFinal?.COMPLETION_DATE || new Date().toISOString().substring(0, 10),
          achievementSummary: latestFinal?.ACHIEVEMENT_SUMMARY || '',
          remarks: latestFinal?.REMARKS || ''
        });

        this.imageObject = [];
        this.selectedImgArrayDetails = [];
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        Swal.fire('Error', err?.error?.message || 'प्रकल्पाची माहिती लोड होऊ शकली नाही.', 'error');
      }
    });
  }

  get hasUploadedDocument(): boolean {
    const hasNew = this.imageObject.some(obj =>
      obj && Object.values(obj).some((v: any) => typeof v === 'string' && v.startsWith('data:'))
    );
    const hasExisting = this.finalReports.some(r => Array.isArray(r.finalReportCode) && r.finalReportCode.length > 0);
    return hasNew || hasExisting;
  }

  submit(event: Event): void {
    event.preventDefault();
    this.formSubmitted = true;

    if (this.pendingFileReads > 0) {
      Swal.fire('कृपया थांबा', 'कागदपत्र फाइल लोड होत आहे. कृपया एक सेकंद थांबून पुन्हा प्रयत्न करा.', 'info');
      return;
    }

    if (!this.readiness?.alreadyCompleted && !this.readiness?.isEligibleForFinalReport) {
      const pendingList = (this.readiness?.missingSteps || []).map((m: string) => `• ${m}`).join('<br/>');
      Swal.fire({
        icon: 'warning',
        title: 'अंतिम २ऱ्या वर्षाची पूर्तता बाकी!',
        html: `<div style="text-align:left;font-size:13px;">प्रकल्प समाप्ती अहवाल तयार करण्यापूर्वी खालील टप्पे पूर्ण करणे आवश्यक आहे:<br/><br/>${pendingList}</div>`,
        confirmButtonText: 'समजले'
      });
      return;
    }

    if (!this.hasUploadedDocument) {
      Swal.fire({
        icon: 'warning',
        title: 'कागदपत्र आवश्यक',
        text: 'कृपया प्रकल्प समाप्ती अहवालाची PDF / इमेज फाइल (Step 2 मध्ये) अपलोड करा.',
        confirmButtonText: 'ठीक आहे'
      });
      return;
    }

    const rawUser: any = localStorage.getItem('user');
    const result = rawUser ? JSON.parse(rawUser) : {};
    const formVal = this.angForm.getRawValue();

    const dataToSend = {
      TRAN_NO: this.updateID,
      FINANCIAL_YEAR: formVal.finanaceYear || this.financeYear,
      PROJECT_YEAR: this.readiness?.expectedYears || 2,
      COMPLETION_DATE: formVal.completionDate || new Date().toISOString().substring(0, 10),
      SANCTIONED_AMOUNT: String(this.readiness?.totalSanctioned ?? formVal.SanctionedAmount ?? 0),
      RECEIVED_AMOUNT: String(this.readiness?.totalReceived ?? formVal.ReceivedAmount ?? 0),
      EXPENDITURE_AMOUNT: String(this.readiness?.totalExpenditure ?? formVal.ExpenditureDone ?? 0),
      UNSPENT_BALANCE: String(this.readiness?.unspentBalance ?? formVal.UsableBalance ?? 0),
      ACHIEVEMENT_SUMMARY: formVal.achievementSummary || '',
      REMARKS: formVal.remarks || '',
      USER: result?.USERNAME || 'USER',
      Document: this.imageObject
    };

    this.submitting = true;
    this._finalReport.postData(dataToSend).subscribe({
      next: () => {
        this.submitting = false;
        this.formSubmitted = false;
        this.loadCompletionStatus(this.updateID);
        Swal.fire({
          icon: 'success',
          title: 'यशस्वी!',
          text: 'अंतिम प्रकल्प समाप्ती अहवाल (Project Completion Report) यशस्वीरित्या तयार व जतन केला आहे.',
          showCancelButton: true,
          confirmButtonText: 'PDF अहवाल पहा / डाउनलोड करा',
          cancelButtonText: 'यादीकडे जा (Back)',
          confirmButtonColor: '#0f459b'
        }).then((choice) => {
          if (choice.isConfirmed) {
            this.openPdfPreview();
          } else {
            this.router.navigate(['/finalProjectReport/prepareProjectCompletionReport']);
          }
        });
      },
      error: (error) => {
        this.submitting = false;
        const msg =
          error?.error?.message ||
          (error?.status === 404
            ? 'Failed to load resource: the server responded with a status of 404'
            : 'प्रकल्प समाप्ती अहवाल जतन करताना त्रुटी आली.');
        Swal.fire({
          title: 'अपूर्ण माहिती / त्रुटी',
          text: Array.isArray(msg) ? msg.join(', ') : msg,
          icon: 'error',
          confirmButtonColor: '#229954',
          confirmButtonText: 'OK'
        });
      }
    });
  }

  fileChangeEvent(event: Event, _idx: number, valueid: any): void {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl?.files?.[0];
    if (!file) return;

    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      Swal.fire({
        title: 'फाइल मर्यादा ओलांडली!',
        text: `निवडलेली फाइल १० MB पेक्षा मोठी आहे (${(file.size / (1024 * 1024)).toFixed(2)} MB). कृपया १० MB च्या मर्यादेतील फाइल निवडा.`,
        icon: 'warning',
        confirmButtonText: 'ठीक आहे'
      });
      inputEl.value = '';
      return;
    }

    this.pendingFileReads += 1;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const existingIdx = this.imageObject.findIndex(el => el && Number(Object.keys(el)[0]) === Number(valueid));
      const obj = { [valueid]: dataUrl };
      if (existingIdx >= 0) {
        this.imageObject[existingIdx] = obj;
        this.selectedImgArrayDetails[existingIdx] = obj;
      } else {
        this.imageObject.push(obj);
        this.selectedImgArrayDetails.push(obj);
      }
      this.pendingFileReads = Math.max(0, this.pendingFileReads - 1);
    };
    reader.onerror = () => {
      this.pendingFileReads = Math.max(0, this.pendingFileReads - 1);
    };
    reader.readAsDataURL(file);
  }

  viewImagePreview(_ele: any, id: any): void {
    for (const item of this.selectedImgArrayDetails) {
      if (item && item[id]) {
        this.previewDataUrlOrLink(item[id]);
        return;
      }
    }
    this.isImgPreview = false;
    this.selectedImagePreview = '';
  }

  viewExistingAttachment(attachPath: string): void {
    if (!attachPath) return;
    const link = withFileToken(`${this.url}/${String(attachPath).replace(/^\/+/, '')}`);
    this.isImgPreview = true;
    this.selectedImagePreview = link;
    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(link);
  }

  private previewDataUrlOrLink(raw: string): void {
    this.isImgPreview = true;
    this.selectedImagePreview = raw;
    if (raw.startsWith('data:application/pdf')) {
      try {
        const base64Data = raw.split(',')[1];
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const blob = new Blob([new Uint8Array(byteNumbers)], { type: 'application/pdf' });
        const blobUrl = URL.createObjectURL(blob);
        this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);
        return;
      } catch {
        // fall through to direct trust URL
      }
    }
    this.urlMap = this.sanitizer.bypassSecurityTrustResourceUrl(raw);
  }

  fileLink(relativePath: string): string {
    if (!relativePath) return '';
    return withFileToken(`${this.url}/${String(relativePath).replace(/^\/+/, '')}`);
  }

  openUtilizationCertificate(): void {
    this.router.navigateByUrl('/utility/sectionLetter/' + this.updateID);
  }

  openStatementOfExpenditure(): void {
    this.router.navigateByUrl('/utility/statementOfExpenditure/' + this.updateID);
  }

  openPdfPreview(): void {
    this.currentDate = new Date();
    this.showPdfModal = true;
  }

  closePdfPreview(): void {
    this.showPdfModal = false;
  }

  downloadPdfFile(): void {
    const element = document.getElementById('completionPdfSheet');
    if (!element) return;
    this.isGeneratingPdf = true;
    html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#ffffff' }).then(canvas => {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const margin = 8;
      const printableW = 210 - margin * 2;
      const printableH = 297 - margin * 2;
      const imgH = (canvas.height * printableW) / canvas.width;
      const imgData = canvas.toDataURL('image/png');

      if (imgH <= printableH) {
        pdf.addImage(imgData, 'PNG', margin, margin, printableW, imgH);
      } else {
        let heightLeft = imgH;
        let pos = margin;
        pdf.addImage(imgData, 'PNG', margin, pos, printableW, imgH);
        heightLeft -= printableH;
        while (heightLeft > 0) {
          pos -= printableH;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', margin, pos, printableW, imgH);
          heightLeft -= printableH;
        }
      }
      pdf.save(`Project_Completion_Report_${this.updateID}.pdf`);
      this.isGeneratingPdf = false;
    }).catch(() => {
      this.isGeneratingPdf = false;
    });
  }

  money(v: any): string {
    const n = Number(String(v ?? '0').replace(/,/g, '')) || 0;
    return '₹ ' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  Back(): void {
    this.router.navigate(['/finalProjectReport/prepareProjectCompletionReport']);
  }
}
