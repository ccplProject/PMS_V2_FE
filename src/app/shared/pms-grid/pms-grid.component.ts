import {
  AfterViewInit, ChangeDetectorRef, Component, DoCheck, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, TemplateRef, ViewChild
} from '@angular/core';
import { UltraGridColumn, UltraGridComponent, UltraGridConfig } from 'bways-grid';

/**
 * PMS bridge between the existing screens (written for angular-datatables) and `bways-grid`.
 *
 * The grid itself is used with ALL of its features switched on - nothing is re-implemented here:
 *   side bar (Columns chooser, Filters, Highlights / conditional formatting, Export, Analytics charts, Reset),
 *   status bar, global search with highlighting, header menus + set/condition filters, multi-column sort,
 *   column resize / reorder / pin, row grouping (drag a column to the group zone), pivot, aggregation totals,
 *   in-grid formula columns, Excel / PDF / CSV export, print, and saved report state per screen (localStorage).
 *
 * What this component does:
 *   - keeps the screens' existing `ajax(params, callback)` function (role based endpoint selection, filterData,
 *     PaginationDto on the backend - all unchanged) and uses it ONLY to fetch the data: the whole list is read in
 *     chunks and handed to the grid, which then sorts / filters / searches / groups / pages / exports it itself;
 *   - turns the old per-cell <td> markup into `cellTemplate`s so every click handler / ngIf / ngClass still works;
 *   - offers the small DataTables compatibility API (`dtElement.dtInstance.then(dt => dt.ajax.reload())`).
 */
export interface PmsGridColumn {
  /** column heading */
  title: string;
  /** property path of the row, e.g. 'TRAN_NO' or 'funAjency.NAME' */
  data?: string;
  /** custom display value, e.g. row => row.HOD_APPROVAL == 1 ? 'Approved' : 'Inprocess' */
  render?: (row: any) => any;
  /** true for the Action column (pinned left, not sortable / groupable) */
  actions?: boolean;
  width?: number;
  align?: 'left' | 'center' | 'right';
  /** force money/number behaviour on or off (default: guessed from the heading, e.g. "Amount", "Cost") */
  numeric?: boolean;
  numberFormat?: UltraGridColumn['numberFormat'];
  hide?: boolean;
}

export type PmsAjax = (params: any, callback: (resp: { recordsTotal: number; recordsFiltered?: number; data: any[] }) => void) => void;

const MONEY = /(amount|cost|balance|budget|expenditure|sanction(ed)?\b|payment|fellowship|salary|deposit|received|estimate)/i;
const NOT_MONEY = /(status|date|head\b|name|no\.?$|number|year|code|period|duration|title|agency|department|scheme|type|mode|by\b)/i;
const STATUS_COL = /status/i;
const CHUNK = 500;

@Component({
  selector: 'pms-grid',
  template: `
    <div class="pms-grid-host" [style.height]="height">
      <div class="pms-loading" *ngIf="loading">Loading data...</div>
      <bways-grid #grid
        [columns]="ultraColumns"
        [rowData]="rowData"
        [pagination]="pagination"
        [pageSize]="pageLength"
        [config]="config"
        (rowClicked)="rowClicked.emit($event)"
        (selectionChanged)="selectionChanged.emit($event)"
        (gridReady)="gridReady.emit($event)">
      </bways-grid>
    </div>
    <ng-template #cellHost let-flat let-column="column">
      <ng-container *ngIf="tplByField[column.field] as t">
        <ng-container *ngTemplateOutlet="t; context: { $implicit: flat?.__row, row: flat?.__row, index: flat?.__index }"></ng-container>
      </ng-container>
    </ng-template>
    <ng-template #pillCell let-flat let-column="column">
      <span class="pms-pill" [ngClass]="pillClass(flat[column.field])" *ngIf="flat[column.field] !== '' && flat[column.field] !== null && flat[column.field] !== undefined">{{ flat[column.field] }}</span>
    </ng-template>
    <ng-template #actionCell let-flat>
      <ng-container *ngIf="actionsTemplate">
        <ng-container *ngTemplateOutlet="actionsTemplate; context: { $implicit: flat?.__row, row: flat?.__row, index: flat?.__index }"></ng-container>
      </ng-container>
    </ng-template>
  `,
  styles: [`
    .pms-grid-host { position: relative; width: 100%; min-height: 580px; }
    .pms-pill { display: inline-flex; align-items: center; gap: 6px; padding: 2px 10px 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; line-height: 18px; background: #f1f2f4; color: #4b5563; white-space: nowrap; }
    .pms-pill:before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: .85; }
    .pms-pill.ok { background: #e7f6ee; color: #1f7a4d; }
    .pms-pill.warn { background: #fdf3de; color: #9a6208; }
    .pms-pill.bad { background: #fdeaea; color: #b42f2f; }
    .pms-pill.info { background: #eaf0fd; color: #2a4fb3; }
    .pms-loading { position: absolute; z-index: 5; top: 50%; left: 50%; transform: translate(-50%, -50%); padding: 6px 16px; border-radius: 4px; background: #4680ff; color: #fff; font-size: 13px; box-shadow: 0 2px 8px rgba(0,0,0,.25); }
  `]
})
export class PmsGridComponent implements OnInit, OnChanges, AfterViewInit, DoCheck {
  /** column definitions (DataTables-like: title / data / render / actions) */
  @Input() columns: PmsGridColumn[] = [];
  /** server mode: the page's existing ajax(params, callback) function; used to fetch the whole list */
  @Input() ajax?: PmsAjax;
  /** server mode: where the old code stored the rows it fetched (read after each callback) */
  @Input() rowsSource?: () => any[];
  /** client mode: plain array of rows */
  @Input() rows?: any[];
  /** one <ng-template> per column holding the original <td> markup (same order as [columns]) */
  @Input() cellTemplates: TemplateRef<any>[] = [];
  /** template for the Action column when no per-column templates are given */
  @Input() actionsTemplate?: TemplateRef<any>;
  /** rows per page (the grid's own page-size menu lets the user change it) */
  @Input() pageLength = 10;
  @Input() pagination = true;
  /** height of the grid area; the grid scrolls inside it */
  @Input() height = 'max(580px, calc(100vh - 250px))';
  /** file name used for Excel / PDF / CSV export */
  @Input() exportFileName?: string;
  /** key under which the user's layout (filters, column order, widths, highlights) is remembered */
  @Input() stateKey?: string;
  /** extra / overriding bways-grid configuration (anything of UltraGridConfig) */
  @Input() gridConfig: Partial<UltraGridConfig> = {};
  /** kept so old markup that still passes it does not break (the grid has its own page-size menu) */
  @Input() lengthMenu: number[] = [];
  @Input() showLength = false;
  @Input() exportable = true;

  @Output() rowClicked = new EventEmitter<any>();
  @Output() selectionChanged = new EventEmitter<any[]>();
  @Output() gridReady = new EventEmitter<UltraGridComponent>();

  @ViewChild('grid') grid?: UltraGridComponent;
  @ViewChild('actionCell', { static: true }) actionCell!: TemplateRef<any>;
  @ViewChild('cellHost', { static: true }) cellHost!: TemplateRef<any>;
  @ViewChild('pillCell', { static: true }) pillCell!: TemplateRef<any>;
  tplByField: { [field: string]: TemplateRef<any> } = {};

  ultraColumns: UltraGridColumn[] = [];
  rowData: any[] = [];
  loading = false;
  config: UltraGridConfig = {};

  private keys: string[] = [];
  private draw = 0;
  private lastRows?: any[];
  private lastLen = -1;
  private loadToken = 0;

  constructor(private cdr: ChangeDetectorRef) { }

  /** DataTables-compat helpers some screens read */
  get page() { return 0; }
  get total() { return this.rowData.length; }
  get totalPages() { return Math.max(1, Math.ceil(this.rowData.length / this.pageLength)); }
  get pageRows() { return this.rowData; }

  ngOnInit(): void { this.build(); }

  ngAfterViewInit(): void { this.build(); this.load(); this.cdr.detectChanges(); }

  ngOnChanges(ch: SimpleChanges): void {
    if (ch['columns'] || ch['actionsTemplate'] || ch['cellTemplates'] || ch['gridConfig'] || ch['exportFileName'] || ch['stateKey']) { this.build(); }
  }

  /** client mode: the page may fill / push into its array instead of assigning a new one, so watch it */
  ngDoCheck(): void {
    if (this.ajax) { return; }
    const r = this.rows;
    const len = r ? r.length : -1;
    if (r !== this.lastRows || len !== this.lastLen) {
      this.lastRows = r; this.lastLen = len;
      this.load();
    }
  }

  /** same idea as `dtInstance.ajax.reload()`: fetch the list again (the grid keeps its filters / sort / page) */
  reload(_resetPaging = false): void { this.load(); }

  /** DataTables compatibility: `@ViewChild(...) dtElement` + `dtElement.dtInstance.then(dt => dt.ajax.reload())` */
  get dtInstance(): Promise<any> {
    const self = this;
    const colApi: any = { every: (_fn: any) => colApi, search: () => colApi, draw: () => colApi, footer: () => null, visible: () => colApi };
    const api: any = {
      ajax: { reload: (cb?: any, resetPaging?: boolean) => { self.reload(resetPaging === true); if (cb) { cb(); } } },
      draw: () => { self.reload(); return api; },
      destroy: () => api,
      clear: () => api,
      search: () => api,
      columns: () => colApi,
      column: () => colApi,
      page: Object.assign((_p?: any) => api, { info: () => ({ page: 0, pages: self.totalPages, recordsTotal: self.total, length: self.pageLength }) }),
      rows: () => ({ data: () => self.rowData.map(r => r.__row), remove: () => api, add: () => api, every: () => api }),
      on: () => api,
      off: () => api,
    };
    return Promise.resolve(api);
  }

  // ------------------------------------------------------------------------------------------------ configuration
  private isMoney(c: PmsGridColumn): boolean {
    if (c.actions) { return false; }
    if (c.numeric !== undefined) { return c.numeric; }
    const t = c.title || '';
    return MONEY.test(t) && !NOT_MONEY.test(t.replace(MONEY, ''));
  }

  /** column width from the heading length / type, so headings are not cut and the header cells line up with the data cells */
  private widthFor(c: PmsGridColumn, money: boolean): number {
    if (c.actions) { return 100; }
    const len = (c.title || '').trim().length;
    const w = len * 7 + 48;                       // heading text + sort/filter icons
    return money ? Math.max(w, 140) : Math.min(Math.max(w, 110), 200);
  }

  /** colour of a status pill, chosen from the words in the status text */
  pillClass(v: any): string {
    const t = String(v == null ? '' : v).toLowerCase();
    if (/(approv|complete|accept|active|done|paid|sanction|received|forward)/.test(t) && !/(not |in)active|un?approv/.test(t)) { return 'ok'; }
    if (/(reject|cancel|stop|inactive|denied|fail|overdue)/.test(t)) { return 'bad'; }
    if (/(pending|inprocess|in process|progress|wait|await|draft|open|new)/.test(t)) { return 'warn'; }
    return 'info';
  }

  private build() {
    this.keys = this.columns.map((c, i) => c.actions ? '__actions' : 'c' + i + '_' + String(c.data || c.title).replace(/\W/g, '_'));
    this.ultraColumns = this.columns.map((c, i) => {
      const money = this.isMoney(c);
      const col: UltraGridColumn = {
        field: this.keys[i],
        headerName: (c.title || '').replace(/\s+/g, ' ').trim(),
        width: c.width || this.widthFor(c, money),
        minWidth: c.actions ? 70 : 90,
        sortable: !c.actions,
        resizable: true,
        align: money ? 'right' : c.align,
        hide: c.hide,
      };
      if (money) {
        col.numberFormat = c.numberFormat || 'comma';
        col.decimals = 2;
        col.total = true;              // column total in the status bar / group footers
        col.aggFunc = 'sum';
        (col as any).cellClass = 'pms-amt';   // amounts: bold (Indian grouping comes from numberFormat 'comma' + locale en-IN)
      } else if (c.numberFormat) {
        col.numberFormat = c.numberFormat;
      }
      if (!c.actions && !money) { col.enableRowGroup = true; } // text columns can be dragged into the group zone
      const own = this.cellTemplates && this.cellTemplates[i];
      if (own && this.cellHost) {
        this.tplByField[col.field] = own;
        col.cellTemplate = this.cellHost;
      } else if (c.actions && this.actionCell) {
        col.cellTemplate = this.actionCell;
      } else if (!c.actions && !money && STATUS_COL.test(c.title || '') && this.pillCell) {
        col.cellTemplate = this.pillCell;    // status columns are shown as coloured pills (value stays the same text)
      }
      if (c.actions) { col.pinned = 'left'; }
      return col;
    });

    const path = (typeof location !== 'undefined' ? location.pathname : '').replace(/\W+/g, '_');
    this.config = {
      theme: 'ag-theme-alpine',
      rowHeight: 34,
      headerHeight: 38,
      locale: 'en-IN',
      // ---- every tool of the grid is on ----
      sideBar: true,
      sideBarToolPanels: ['columns', 'filters', 'highlights', 'export', 'analytics', 'reset'],
      statusBar: true,
      globalSearch: true,
      multiSort: true,
      enableColorFilter: true,
      enableFormulaColumns: true,
      defaultNumberFormat: 'comma',
      // ---- the user's own layout is remembered per screen ----
      stateKey: this.stateKey || ('pms' + path + '_' + this.columns.length),
      enableLocalStorage: true,
      exportFileName: this.exportFileName || (path.split('_').filter(Boolean).pop() || 'PMS_Report'),
      ...this.gridConfig,
    };
  }

  // ------------------------------------------------------------------------------------------------ data
  private async load() {
    const token = ++this.loadToken;
    if (!this.ajax) {
      this.rowData = (this.rows || []).map((r, i) => this.flatten(r, i));
      this.cdr.markForCheck();
      return;
    }
    this.loading = true;
    this.cdr.markForCheck();
    try {
      const all: any[] = [];
      let total = Infinity;
      for (let start = 0; start < total; start += CHUNK) {
        const got = await this.fetchChunk(start);
        if (token !== this.loadToken) { return; }       // a newer reload started, drop this one
        total = got.total;
        all.push(...got.rows);
        if (!got.rows.length) { break; }
      }
      this.rowData = all.map((r, i) => this.flatten(r, i));
    } catch (e) {
      console.error('[pms-grid] could not load data', e);
      this.rowData = [];
    } finally {
      if (token === this.loadToken) { this.loading = false; this.cdr.detectChanges(); }
    }
  }

  private fetchChunk(start: number): Promise<{ rows: any[]; total: number }> {
    return new Promise((resolve, reject) => {
      const params: any = {
        draw: ++this.draw,
        start,
        length: CHUNK,
        search: { value: '', regex: false },
        order: [],
        columns: this.columns.map(c => ({ data: c.data, name: '', searchable: true, orderable: !c.actions, search: { value: '', regex: false } })),
      };
      // Some screens have no branch for the logged-in role (e.g. Admin) and never call back: stop waiting after 30 s
      const guard = setTimeout(() => { console.warn('[pms-grid] the data function did not answer in 30 s - showing an empty list'); resolve({ rows: [], total: 0 }); }, 30000);
      try {
        this.ajax!(params, resp => {
          clearTimeout(guard);
          // rows: prefer what the callback carries, else what the page stored while fetching (old DataTables code style)
          const rows = resp && resp.data && resp.data.length ? resp.data.slice() : (this.rowsSource ? (this.rowsSource() || []).slice() : []);
          resolve({ rows, total: resp ? Number(resp.recordsTotal) || rows.length : rows.length });
        });
      } catch (e) { clearTimeout(guard); reject(e); }
    });
  }

  private flatten(row: any, index = 0) {
    const flat: any = { __row: row, __index: index };
    this.columns.forEach((c, i) => {
      if (c.actions) { return; }
      let v = c.render ? c.render(row) : this.path(row, c.data);
      if (this.isMoney(c) && v !== '' && v !== null && v !== undefined) {
        const n = Number(String(v).replace(/,/g, ''));
        if (Number.isFinite(n)) { v = n; }
      }
      flat[this.keys[i]] = v;
    });
    return flat;
  }

  private path(row: any, p?: string) {
    if (!p) { return ''; }
    return p.split('.').reduce((o, k) => (o == null ? o : o[k]), row);
  }
}
