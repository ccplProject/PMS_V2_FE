import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { ApprovedService } from '../approved/approved.service';
import jsPDF from 'jspdf';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import html2canvas from 'html2canvas';

// OLD (crashes the whole funding-proposal module with pdfmake >= 0.2.x): pdfMake.vfs = pdfFonts.pdfMake.vfs;
// NEW: works with both the old ({pdfMake:{vfs}}) and the new (vfs object itself) vfs_fonts shape.
(pdfMake as any).vfs = (pdfFonts as any)?.pdfMake?.vfs || (pdfFonts as any)?.default || pdfFonts;
import htmlToPdfmake from 'html-to-pdfmake';
@Component({
  selector: 'app-print-form',
  templateUrl: './print-form.component.html',
  styleUrls: ['./print-form.component.scss']
})
export class PrintFormComponent implements OnInit {
  @ViewChild('printableArea') printableArea: ElementRef;

  id
  Tran_No
  Name
  Department
  Scheme_Name
  Project_Title
  Funding_Agency
  Duration
  Proposed_Amount
  griddata = []
  channel = []

  constructor(public router: Router,
    private route: ActivatedRoute,
    private _newProposal: NewProposalService,
    private _approved: ApprovedService,) {
    this.route.params.subscribe(params => {
      this.id = params['data'];
    })

    this.editClickHandler(this.id)
  }

  ngOnInit(): void {
  }
  editClickHandler(TRAN_NO) {
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {
      this.Tran_No = data.TRAN_NO
      this.Name = data.SHORT_NAME
      this.Department = data.department.NAME
      this.Scheme_Name = data.scheme.NAME
      this.Project_Title = data.PROJECT_NAME
      this.Funding_Agency = data.funAjency.NAME
      this.Duration = data.PROJECT_PERIOD + ' ' + 'Months'
      this.Proposed_Amount = data.TRAN_AMOUNT
      data.proposedBudget.forEach(element => {
        if (element.ITEM_TYPE == 'Non Recurring') {
          this.griddata.push(element)
        }
      });
      data.proposedBudget.forEach(element => {
        if (element.ITEM_TYPE == 'Recurring') {
          this.griddata.push(element)
        }
      });
      this._approved.getChannelApproveData(TRAN_NO).subscribe(res => {
        if (res?.length != 0) {
          res.forEach(ele => {
            if (this.id == ele.TRAN_NO) {
              this.channel.push(ele)
            }
          })
        }
      })

    })
  }
  printPage(data) {
    var printContents = document.getElementById(data).innerHTML;
    var originalContents = document.body.innerHTML;
    document.body.innerHTML = printContents;
    var printButton = document.getElementById("printButton");
    var backbutton = document.getElementById("backbutton");
    printButton.style.visibility = 'hidden';
    backbutton.style.visibility = 'hidden';
    window.print();
    printButton.style.visibility = 'inherit';
    backbutton.style.visibility = 'inherit';
    document.body.innerHTML = originalContents;
    window.close();

  }

  BackChannel() {
    this.router.navigate(['/MyProjectProposal/approvedProposal']);

  }


  downloadAsPDF() {
  const DATA: any = this.printableArea.nativeElement;

  html2canvas(DATA, {
    scale: 2,
    useCORS: true,
    scrollY: -window.scrollY
  }).then(canvas => {

    const imgWidth = 210; // A4 width in mm
    const pageHeight = 295;
    const imgHeight = canvas.height * imgWidth / canvas.width;
    let heightLeft = imgHeight;

    const imgData = canvas.toDataURL('image/png');

    const pdf = new jsPDF('p', 'mm', 'a4');
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save('Proposal.pdf');
  });
}

}
