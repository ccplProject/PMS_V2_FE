/**
 * Local replacement for the abandoned `ngx-perfect-scrollbar` package (not compatible with Angular >= 16).
 * Keeps the same public names/selectors so existing imports and `<perfect-scrollbar>` templates work unchanged.
 * Wraps the framework-agnostic `perfect-scrollbar` library.
 */
import {
  AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Inject, InjectionToken,
  Input, NgModule, NgZone, OnChanges, OnDestroy, Optional, Output, SimpleChanges, ViewChild, ViewEncapsulation
} from '@angular/core';
import PerfectScrollbar from 'perfect-scrollbar';

export interface PerfectScrollbarConfigInterface extends PerfectScrollbar.Options {
  [key: string]: any;
}

export class PerfectScrollbarConfig implements PerfectScrollbarConfigInterface {
  [key: string]: any;
  constructor(config: PerfectScrollbarConfigInterface = {}) { this.assign(config); }
  assign(config: PerfectScrollbarConfigInterface = {}) { for (const key in config) { this[key] = config[key]; } }
}

export const PERFECT_SCROLLBAR_CONFIG = new InjectionToken<PerfectScrollbarConfigInterface>('PERFECT_SCROLLBAR_CONFIG');

@Component({
  selector: 'perfect-scrollbar',
  exportAs: 'ngxPerfectScrollbar',
  template: `<div #ps class="ps" style="position: static; display: block; width: inherit; height: inherit; max-width: inherit; max-height: inherit;"><div class="ps-content"><ng-content></ng-content></div></div>`,
  styles: [`
    perfect-scrollbar { position: relative; display: block; overflow: hidden; width: 100%; height: 100%; max-width: 100%; max-height: 100%; }
    perfect-scrollbar[hidden] { display: none; }
    perfect-scrollbar > .ps { position: static; display: block; width: inherit; height: inherit; max-width: inherit; max-height: inherit; }
  `],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PerfectScrollbarComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() disabled = false;
  @Input() usePSClass = true;
  @Input() autoPropagation = false;
  @Input() scrollIndicators = false;
  @Input() config?: PerfectScrollbarConfigInterface;

  @Output() psScrollY = new EventEmitter<any>();
  @Output() psScrollX = new EventEmitter<any>();
  @Output() psScrollUp = new EventEmitter<any>();
  @Output() psScrollDown = new EventEmitter<any>();
  @Output() psScrollLeft = new EventEmitter<any>();
  @Output() psScrollRight = new EventEmitter<any>();
  @Output() psYReachEnd = new EventEmitter<any>();
  @Output() psYReachStart = new EventEmitter<any>();
  @Output() psXReachEnd = new EventEmitter<any>();
  @Output() psXReachStart = new EventEmitter<any>();

  @ViewChild('ps', { static: true }) psRef!: ElementRef<HTMLElement>;
  instance: PerfectScrollbar | null = null;
  private listeners: Array<[string, (e: Event) => void]> = [];

  constructor(private zone: NgZone, @Optional() @Inject(PERFECT_SCROLLBAR_CONFIG) private defaults: PerfectScrollbarConfigInterface | null) {}

  ngAfterViewInit(): void { if (!this.disabled) { this.create(); } }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.psRef || !this.instance && !changes['disabled']) { return; }
    if (changes['disabled']) { this.disabled ? this.destroy() : this.create(); }
    else if (changes['config'] && !this.disabled) { this.destroy(); this.create(); }
  }

  ngOnDestroy(): void { this.destroy(); }

  update(): void { this.instance?.update(); }

  private create(): void {
    if (this.instance) { return; }
    const el = this.psRef.nativeElement;
    const options = new PerfectScrollbarConfig({ ...(this.defaults || {}), ...(this.config || {}) });
    this.zone.runOutsideAngular(() => { this.instance = new PerfectScrollbar(el, options as PerfectScrollbar.Options); });
    const map: Record<string, EventEmitter<any>> = {
      'ps-scroll-y': this.psScrollY, 'ps-scroll-x': this.psScrollX, 'ps-scroll-up': this.psScrollUp,
      'ps-scroll-down': this.psScrollDown, 'ps-scroll-left': this.psScrollLeft, 'ps-scroll-right': this.psScrollRight,
      'ps-y-reach-end': this.psYReachEnd, 'ps-y-reach-start': this.psYReachStart,
      'ps-x-reach-end': this.psXReachEnd, 'ps-x-reach-start': this.psXReachStart
    };
    Object.keys(map).forEach(name => {
      if (!map[name].observed) { return; }
      const fn = (e: Event) => this.zone.run(() => map[name].emit(e));
      el.addEventListener(name, fn);
      this.listeners.push([name, fn]);
    });
  }

  private destroy(): void {
    const el = this.psRef?.nativeElement;
    this.listeners.forEach(([n, f]) => el?.removeEventListener(n, f));
    this.listeners = [];
    if (this.instance) { this.zone.runOutsideAngular(() => this.instance!.destroy()); this.instance = null; }
  }
}

@NgModule({
  declarations: [PerfectScrollbarComponent],
  exports: [PerfectScrollbarComponent]
})
export class PerfectScrollbarModule {}
