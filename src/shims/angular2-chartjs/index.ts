/**
 * Local replacement for the abandoned `angular2-chartjs` package (not compatible with Angular >= 16).
 * Same `<chart [type] [data] [options]>` API, backed by chart.js 2.x.
 */
import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, NgModule, NgZone,
  OnChanges, OnDestroy, Output, SimpleChanges, ViewChild
} from '@angular/core';
import * as _Chart from 'chart.js';
const Chart: any = (_Chart as any).default || _Chart;

@Component({
  selector: 'chart',
  template: `<canvas #canvas [attr.width]="width" [attr.height]="height"></canvas>`,
  styles: [`:host { display: block; position: relative; }`],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChartComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() type: string;
  @Input() data: any;
  @Input() options: any;
  @Input() plugins: any[] = [];
  @Input() width: number;
  @Input() height: number;
  @Output() select = new EventEmitter<any>();

  @ViewChild('canvas', { static: true }) canvas!: ElementRef<HTMLCanvasElement>;
  chart: any = null;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void { this.create(); }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.chart) { return; }
    if (changes['type'] || changes['options'] || changes['plugins']) { this.destroy(); this.create(); }
    else if (changes['data']) { this.chart.data = this.data; this.chart.update(); }
  }

  ngOnDestroy(): void { this.destroy(); }

  private create(): void {
    if (!this.type || !this.data) { return; }
    this.zone.runOutsideAngular(() => {
      this.chart = new Chart(this.canvas.nativeElement.getContext('2d'), {
        type: this.type, data: this.data, options: this.options || {}, plugins: this.plugins || []
      } as any);
    });
  }

  private destroy(): void { if (this.chart) { this.chart.destroy(); this.chart = null; } }
}

@NgModule({ declarations: [ChartComponent], exports: [ChartComponent] })
export class ChartModule {}
