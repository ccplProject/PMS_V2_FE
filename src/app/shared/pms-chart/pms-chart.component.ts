import { AfterViewInit, Component, ElementRef, Input, NgZone, OnChanges, OnDestroy, ViewChild } from '@angular/core';

/**
 * Tiny ECharts wrapper (no extra library needed - `echarts` is already a dependency).
 * Usage: <pms-chart [option]="chartOption" height="260px"></pms-chart>
 * Presentation only: it just draws whatever option object the page gives it.
 */
@Component({
  selector: 'pms-chart',
  template: `<div #host class="pms-chart-host" [style.height]="height"></div>`,
  styles: [`:host{display:block;width:100%} .pms-chart-host{width:100%}`]
})
export class PmsChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() option: any;
  @Input() height = '260px';
  @ViewChild('host', { static: true }) host: ElementRef<HTMLDivElement>;
  private chart: any;
  private ro: ResizeObserver;
  private disposed = false;

  constructor(private zone: NgZone) { }

  async ngAfterViewInit() {
    const echarts = await import('echarts');
    if (this.disposed) { return; }
    this.zone.runOutsideAngular(() => {
      this.chart = echarts.init(this.host.nativeElement);
      this.apply();
      this.ro = new ResizeObserver(() => this.chart && this.chart.resize());
      this.ro.observe(this.host.nativeElement);
    });
  }
  ngOnChanges() { this.apply(); }
  private apply() { if (this.chart && this.option) { this.chart.setOption(this.option, true); } }
  ngOnDestroy() {
    this.disposed = true;
    try { this.ro && this.ro.disconnect(); this.chart && this.chart.dispose(); } catch { }
  }
}
