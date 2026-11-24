import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';

/**
 * Light rich-text editor for the letters (replaces CKEditor 4.6, which is 2017 / unsupported / loaded from a CDN).
 *  - no external library: plain contenteditable + toolbar, works offline
 *  - keeps the letter HTML exactly (inline styles, tables, &nbsp;)
 *  - the auto-filled fields  <%= object.xxx %>  are shown as blue "chips" that cannot be typed into; they are turned back
 *    into the original <%= ... %> tags when the text is read, so the backend gets the same text as before.
 * Usage: <pms-letter-editor [(value)]="mycontent"></pms-letter-editor>
 */
const LABELS: { [k: string]: string } = {
  'object.sanction': 'Utilised amount', 'object.sanctionword': 'Amount in words', 'object.received': 'Received amount', 'object.receivedword': 'Received in words',
  'object.projectName': 'Project title', 'object.schemeName': 'Scheme name', 'object.outwordNo': 'Letter (outward) no.', 'object.startdate': 'Sanction date',
  'object.projectstartdate': 'Project start date', 'object.name': 'Principal Investigator', 'object.year': 'Year', 'object.from_date': 'From date', 'object.to_date': 'To date',
};
/** the expenditure table of the Statement of Expenditure, with its loops (copied from htmltoejsbudget.ejs). Shown as ONE protected block, written back whole. */
const EXP_TABLE = `<table align="center" border="1" cellpadding="1" cellspacing="1" style="width:500px">
			<thead>
				<tr>
					<th scope="row">Item</th>
					<th colspan="3" rowspan="1" scope="col">
						<p>First Year</p>

						<p><span style="font-size:18px">
								<%=object.year%>
							</span></p>
					</th>
				</tr>
			</thead>
			<tbody>
				<tr>
					<th scope="row">&nbsp;</th>
					<td style="text-align:center">Sanctioned Amount (Rs.)</td>
					<td style="text-align:center">Expenses Incurred (Rs.)</td>
					<td>
						<p style="text-align:center">Balance Amount(Rs.)</p>

						<p style="text-align:center">(b-c)</p>
					</td>

				</tr>
				<tr>
					<th scope="row">a</th>
					<td style="text-align:center">b</td>
					<td style="text-align:center">c</td>
					<td style="text-align:center">d</td>

				</tr>
				<% for(var data of object1.tableresponse) { %>
					<% for(var bud of data.BUDGET) { %>
						<tr>
							<th scope="row">
								<%-bud.ITEM_HEAD_NAME%>
							</th>
							<td style="text-align:center">
								<%-bud.ITEM_COST%>
							</td>
							<td style="text-align:center">
								<%-bud.TotHeadCount%>
							</td>
							<td style="text-align:center">
								<%-bud.sub%>
							</td>
						</tr>
						<% } %>
							<% } %>
								<% for(var data of object1.tableresponse) { %>
									<tr>
										<th scope="row">Total (Rs.)</th>
										<td style="text-align:center">
											<%-data.cost_tot%>
										</td>
										<td style="text-align:center">
											<%-data.tot_TotHeadCount%>
										</td>
										<td style="text-align:center">
											<%-data.tot_sub%>
										</td>
									</tr>
									<% } %>

										<tr>
											<th scope="row">Total due amount from university</th>
											<td colspan="3" rowspan="1" style="text-align:justify">&nbsp;</td>

										</tr>
			</tbody>
		</table>`;
const EXP_TABLE_RE = /(?:<%(?:(?!%>)[\s\S])*%>\s*)*<table[^>]*>(?:(?!<\/table>)[\s\S])*?bud\.ITEM_HEAD_NAME(?:(?!<\/table>)[\s\S])*?<\/table>/;
const EXP_TABLE_ENC_RE = /(?:&lt;%(?:(?!%&gt;)[\s\S])*%&gt;\s*)*<table[^>]*>(?:(?!<\/table>)[\s\S])*?bud\.ITEM_HEAD_NAME(?:(?!<\/table>)[\s\S])*?<\/table>/;
const TAG = /<%=\s*([\w.\[\]]+)\s*%>/g;
const TAG_ENC = /&lt;%=\s*([\w.\[\]]+)\s*%&gt;/g;

@Component({
  selector: 'pms-letter-editor',
  template: `
    <div class="le">
      <div class="le-bar" role="toolbar" aria-label="Text formatting">
        <button type="button" (mousedown)="cmd($event,'undo')" title="Undo"><i class="fa-solid fa-rotate-left"></i></button>
        <button type="button" (mousedown)="cmd($event,'redo')" title="Redo"><i class="fa-solid fa-rotate-right"></i></button>
        <span class="sep"></span>
        <button type="button" (mousedown)="cmd($event,'bold')" title="Bold"><i class="fa-solid fa-bold"></i></button>
        <button type="button" (mousedown)="cmd($event,'italic')" title="Italic"><i class="fa-solid fa-italic"></i></button>
        <button type="button" (mousedown)="cmd($event,'underline')" title="Underline"><i class="fa-solid fa-underline"></i></button>
        <span class="sep"></span>
        <button type="button" (mousedown)="cmd($event,'justifyLeft')" title="Align left"><i class="fa-solid fa-align-left"></i></button>
        <button type="button" (mousedown)="cmd($event,'justifyCenter')" title="Centre"><i class="fa-solid fa-align-center"></i></button>
        <button type="button" (mousedown)="cmd($event,'justifyRight')" title="Align right"><i class="fa-solid fa-align-right"></i></button>
        <button type="button" (mousedown)="cmd($event,'justifyFull')" title="Justify"><i class="fa-solid fa-align-justify"></i></button>
        <span class="sep"></span>
        <button type="button" (mousedown)="cmd($event,'insertUnorderedList')" title="Bullets"><i class="fa-solid fa-list-ul"></i></button>
        <button type="button" (mousedown)="cmd($event,'insertOrderedList')" title="Numbering"><i class="fa-solid fa-list-ol"></i></button>
        <button type="button" (mousedown)="cmd($event,'removeFormat')" title="Clear formatting"><i class="fa-solid fa-eraser"></i></button>
        <span class="sep"></span>
        <select class="le-size" (mousedown)="saveSel()" (change)="size($event)" title="Text size">
          <option value="">Size</option><option value="3">14 px</option><option value="4">18 px</option><option value="5">24 px</option><option value="6">32 px</option>
        </select>
        <span class="grow"></span>
        <span class="le-fields" *ngIf="fields.length">Insert field:
          <select class="le-field" (change)="insertField($event)"><option value="">Choose...</option><option *ngFor="let f of fields" [value]="f.key">{{f.label}}</option></select>
        </span>
      </div>
      <div class="le-paper-wrap">
        <div #paper class="le-paper" contenteditable="true" spellcheck="true" (input)="changed()" (blur)="changed()" (paste)="paste($event)"></div>
      </div>
    </div>`,
  styles: [`
    .le { border: 1px solid #e6e8ec; border-radius: 14px; background: #fff; overflow: hidden; }
    .le-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; padding: 8px 10px; border-bottom: 1px solid #eef0f3; background: #fafbfc; }
    .le-bar button { width: 32px; height: 32px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: #4b5563; cursor: pointer; }
    .le-bar button:hover { background: #eef0f3; color: #111827; }
    .le-bar button:active { background: #e1e5ea; }
    .le-bar .sep { width: 1px; height: 20px; background: #e1e5ea; margin: 0 6px; }
    .le-bar .grow { flex: 1; }
    .le-bar select { height: 32px; border: 1px solid #d9dde4; border-radius: 8px; background: #fff; font-size: 12.5px; padding: 0 8px; color: #374151; }
    .le-fields { font-size: 12.5px; color: #6b7280; display: inline-flex; align-items: center; gap: 6px; }
    .le-paper-wrap { background: #eef1f6; padding: 22px 12px; max-height: 70vh; overflow: auto; }
    .le-paper { background: #fff; width: 100%; max-width: 794px; min-height: 560px; margin: 0 auto; padding: 56px 64px; box-shadow: 0 1px 3px rgba(16,24,40,.12), 0 10px 28px -14px rgba(16,24,40,.25);
      font-family: 'Times New Roman', Times, serif; font-size: 16px; line-height: 1.55; color: #111; outline: none; }
    .le-paper:focus { box-shadow: 0 0 0 3px rgba(47,95,208,.18), 0 10px 28px -14px rgba(16,24,40,.25); }
    :host ::ng-deep .le-paper .ph { display: inline-block; padding: 0 8px; margin: 0 1px; border-radius: 6px; background: #eaf0fd; color: #2549a8; border: 1px solid #c9d8f7; font-family: Inter, system-ui, sans-serif; font-size: .78em; font-weight: 600; line-height: 1.6; user-select: all; cursor: default; white-space: nowrap; }
    :host ::ng-deep .le-paper .ph:before { content: '\\2726\\00a0'; opacity: .7; }
    :host ::ng-deep .le-paper .ph-block { margin: 10px auto; max-width: 560px; padding: 12px 16px; border: 1px dashed #9db6e8; border-radius: 10px; background: #f3f7ff; color: #2549a8; font-family: Inter, system-ui, sans-serif; font-size: 13px; font-weight: 600; text-align: center; user-select: none; cursor: default; }
    :host ::ng-deep .le-paper .ph-block small { display: block; font-weight: 400; color: #5b6b8c; margin-top: 2px; }
    :host ::ng-deep .le-paper .ph-block i { margin-right: 6px; }
    :host ::ng-deep .le-paper table { border-collapse: collapse; }
    :host ::ng-deep .le-paper td, :host ::ng-deep .le-paper th { border: 1px solid #bbb; padding: 4px 8px; }
    @media (max-width: 767px) { .le-paper { padding: 28px 18px; } .le-fields { display: none; } }
  `]
})
export class PmsLetterEditorComponent implements AfterViewInit, OnChanges {
  @Input() value = '';
  /** Statement of Expenditure: show the budget table (with its template loops) as one protected block */
  @Input() protectTable = false;
  @Output() valueChange = new EventEmitter<string>();
  @ViewChild('paper', { static: true }) paper!: ElementRef<HTMLDivElement>;
  fields = Object.keys(LABELS).map(k => ({ key: k, label: LABELS[k] }));
  private ready = false;
  private lastEmitted = '';
  private sel: Range | null = null;

  ngAfterViewInit() { this.ready = true; this.render(this.value); }
  ngOnChanges(ch: SimpleChanges) {
    if (ch['value'] && this.ready && this.value !== this.lastEmitted) { this.render(this.value); }
  }

  // ---------- text <-> chips ----------
  private chip(key: string): string {
    const label = LABELS[key] || key.replace(/^object\./, '');
    return `<span class="ph" contenteditable="false" data-ph="${key}">${label}</span>`;
  }
  private render(html: string) {
    let h = html || '';
    if (this.protectTable) {
      const blk = '<div class="ph-block" contenteditable="false" data-block="exp-table"><i class="fa-solid fa-table"></i> Expenditure table <small>- filled automatically from the project budget (item, sanctioned, expense, balance). It cannot be edited here.</small></div>';
      h = h.replace(EXP_TABLE_RE, blk).replace(EXP_TABLE_ENC_RE, blk);
    }
    // the saved text may contain the tags either raw or html-escaped (the old editor escaped them) - handle both
    h = h.replace(TAG, (_m, k) => this.chip(k)).replace(TAG_ENC, (_m, k) => this.chip(k));
    this.paper.nativeElement.innerHTML = h;
    this.lastEmitted = this.read();
  }
  private read(): string {
    const clone = this.paper.nativeElement.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('div.ph-block[data-block="exp-table"]').forEach(n => { const holder = document.createElement('div'); holder.setAttribute('data-exp-table', '1'); n.replaceWith(holder); });
    clone.querySelectorAll('span.ph').forEach(n => n.replaceWith(document.createTextNode(`<%= ${n.getAttribute('data-ph')} %>`)));
    // text nodes holding <%= %> must be written back unescaped (the backend un-escapes &lt; / &gt; anyway, same as before)
    let out = clone.innerHTML.replace(/&lt;%=\s*([\w.\[\]]+)\s*%&gt;/g, '<%= $1 %>');
    out = out.replace(/<div data-exp-table="1"><\/div>/g, () => EXP_TABLE);
    return out;
  }
  changed() {
    const v = this.read();
    if (v !== this.lastEmitted) { this.lastEmitted = v; this.valueChange.emit(v); }
  }

  // ---------- toolbar ----------
  cmd(ev: Event, c: string) { ev.preventDefault(); this.paper.nativeElement.focus(); document.execCommand(c, false); this.changed(); }
  saveSel() { const s = window.getSelection(); if (s && s.rangeCount) { this.sel = s.getRangeAt(0).cloneRange(); } }
  private restoreSel() { const s = window.getSelection(); if (s && this.sel) { s.removeAllRanges(); s.addRange(this.sel); } }
  size(ev: Event) {
    const v = (ev.target as HTMLSelectElement).value; if (!v) { return; }
    this.paper.nativeElement.focus(); this.restoreSel(); document.execCommand('fontSize', false, v); this.changed(); (ev.target as HTMLSelectElement).value = '';
  }
  insertField(ev: Event) {
    const sel = ev.target as HTMLSelectElement; const k = sel.value; if (!k) { return; }
    this.paper.nativeElement.focus(); this.restoreSel();
    document.execCommand('insertHTML', false, this.chip(k) + '&nbsp;'); this.changed(); sel.value = '';
  }
  paste(ev: ClipboardEvent) {                 // paste as plain text (no foreign styles from Word / web)
    ev.preventDefault();
    const t = ev.clipboardData ? ev.clipboardData.getData('text/plain') : '';
    document.execCommand('insertText', false, t); this.changed();
  }
}
