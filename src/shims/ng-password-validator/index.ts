/**
 * Local replacement for `ng-password-validator` (ViewEngine-only package, not compatible with Angular >= 16).
 * Same attribute selector `[NgPasswordValidator]="options"`, same default rules, wording and "pro" look:
 * a popup under the input that lists the password rules and ticks them off while the user types.
 * It is a visual helper only - the form's real validation (pattern / validators) is unchanged.
 */
import { Directive, ElementRef, HostListener, Input, NgModule, OnChanges, OnDestroy, Renderer2 } from '@angular/core';

export interface IPosition { top: number; left: number; }
export interface IPassword { type?: 'number' | 'range'; length?: number; min?: number; max?: number; }
export interface IRules {
  password?: false | IPassword;
  'include-symbol'?: boolean;
  'include-number'?: boolean;
  'include-lowercase-characters'?: boolean;
  'include-uppercase-characters'?: boolean;
}
export interface NgPasswordValidatorOptions {
  placement?: 'top' | 'right' | 'bottom' | 'left';
  'z-index'?: number;
  'animation-duration'?: number;
  'custom-class'?: string;
  shadow?: boolean;
  theme?: 'basic' | 'pro';
  type?: 'inline' | 'popup';
  offset?: number;
  width?: number;
  'max-width'?: number;
  position?: IPosition;
  rules?: IRules;
  heading?: string;
  successMessage?: string;
}

const DEFAULTS: NgPasswordValidatorOptions = {
  placement: 'bottom', 'z-index': 0, 'custom-class': '', shadow: true, theme: 'pro', type: 'popup', offset: 8,
  heading: 'Password Policy', successMessage: 'Awesome! Password requirement fulfilled.',
  rules: {
    password: { type: 'range', length: 8, min: 6, max: 10 },
    'include-symbol': true, 'include-number': true,
    'include-lowercase-characters': true, 'include-uppercase-characters': true
  }
};

@Directive({ selector: '[NgPasswordValidator]' })
export class NgPasswordValidatorDirective implements OnChanges, OnDestroy {
  @Input('NgPasswordValidator') options: NgPasswordValidatorOptions = {};

  private popup: HTMLElement | null = null;
  private ruleEls: Record<string, HTMLElement> = {};
  private successEl: HTMLElement | null = null;

  constructor(private el: ElementRef<HTMLInputElement>, private renderer: Renderer2) {}

  private get opts(): NgPasswordValidatorOptions {
    const o = this.options || {};
    return { ...DEFAULTS, ...o, rules: { ...DEFAULTS.rules, ...(o.rules || {}) } };
  }

  ngOnChanges(): void { if (this.popup) { this.destroyPopup(); this.createPopup(); this.check(); } }

  ngOnDestroy(): void { this.destroyPopup(); }

  @HostListener('focus') onFocus(): void {
    if (!this.popup) { this.createPopup(); }
    this.check();
    this.position();
    requestAnimationFrame(() => { if (this.popup) { this.popup.style.opacity = '1'; } });
  }

  @HostListener('blur') onBlur(): void { this.destroyPopup(); }

  @HostListener('input') onInput(): void { if (this.popup) { this.check(); } }

  @HostListener('keyup') onKeyup(): void { if (this.popup) { this.check(); } }

  private createPopup(): void {
    const o = this.opts; const rules = o.rules || {};
    const p = this.renderer.createElement('div') as HTMLElement;
    this.renderer.addClass(p, 'popup'); this.renderer.addClass(p, 'popup-pro');
    if (o['custom-class']) { this.renderer.addClass(p, o['custom-class']); }
    const dur = o['animation-duration'] != null ? o['animation-duration'] : 300;
    Object.assign(p.style, {
      position: 'absolute', maxWidth: (o['max-width'] || 390) + 'px', width: o.width ? o.width + 'px' : '', background: '#fff', color: '#000',
      textAlign: 'left', borderRadius: '6px', pointerEvents: 'none', padding: '10px', zIndex: String(o['z-index'] || 1000),
      opacity: '0', transition: `opacity ${dur}ms ease-in-out`, boxShadow: o.shadow ? '0 1px 5px 0 rgba(0,0,0,.4)' : 'none', top: '0', left: '0'
    });
    const heading = this.renderer.createElement('div') as HTMLElement;
    heading.textContent = o.heading || ''; Object.assign(heading.style, { fontSize: '16px', marginBottom: '.5rem', fontWeight: '700' });
    p.appendChild(heading);

    const addRule = (key: string, text: string) => {
      const r = this.renderer.createElement('div') as HTMLElement;
      r.textContent = text;
      Object.assign(r.style, { fontSize: '14px', lineHeight: '18px', margin: '3px 0', color: '#6a6a6a' });
      p.appendChild(r); this.ruleEls[key] = r;
    };
    const pw = rules.password;
    if (pw) {
      addRule('password', pw.type === 'number' ? `Password length should be ${pw.length} characters.` : `Password length should be ${pw.min} - ${pw.max} characters.`);
    }
    if (rules['include-symbol']) { addRule('include-symbol', 'Include Symbols:( e.g. @#$% )'); }
    if (rules['include-number']) { addRule('include-number', 'Include Numbers:( e.g.123456 )'); }
    if (rules['include-lowercase-characters']) { addRule('include-lowercase-characters', 'Include Lowercase Characters:(e.g. abcdefgh )'); }
    if (rules['include-uppercase-characters']) { addRule('include-uppercase-characters', 'Include Uppercase Characters:(e.g. ABCDEFGH )'); }

    const ok = this.renderer.createElement('div') as HTMLElement;
    ok.textContent = o.successMessage || '';
    Object.assign(ok.style, { color: '#28a745', textAlign: 'center', fontSize: '16px', marginTop: '5px', display: 'none' });
    p.appendChild(ok); this.successEl = ok;

    document.body.appendChild(p);
    this.popup = p;
  }

  private destroyPopup(): void {
    if (this.popup && this.popup.parentNode) { this.popup.parentNode.removeChild(this.popup); }
    this.popup = null; this.ruleEls = {}; this.successEl = null;
  }

  private check(): void {
    if (!this.popup) { return; }
    const v: string = this.el.nativeElement.value || '';
    const rules = this.opts.rules || {};
    const status: Record<string, boolean> = {};
    const pw = rules.password;
    if (pw) { status['password'] = pw.type === 'number' ? v.length === pw.length : v.length >= (pw.min || 0) && v.length <= (pw.max || Infinity); }
    if (rules['include-symbol']) { status['include-symbol'] = /[^A-Za-z0-9\s]/.test(v); }
    if (rules['include-number']) { status['include-number'] = /\d/.test(v); }
    if (rules['include-lowercase-characters']) { status['include-lowercase-characters'] = /[a-z]/.test(v); }
    if (rules['include-uppercase-characters']) { status['include-uppercase-characters'] = /[A-Z]/.test(v); }

    const labels: Record<string, string> = {};
    Object.keys(this.ruleEls).forEach(k => {
      const r = this.ruleEls[k]; const pass = !!status[k];
      const base = (r.dataset['base'] = r.dataset['base'] || r.textContent || '');
      labels[k] = base;
      r.textContent = (pass ? '✓ ' : '• ') + base;
      r.style.color = pass ? '#28a745' : '#6a6a6a';
    });
    if (this.successEl) { this.successEl.style.display = Object.keys(status).length && Object.values(status).every(Boolean) ? 'block' : 'none'; }
    this.position();
  }

  private position(): void {
    if (!this.popup) { return; }
    const rect = this.el.nativeElement.getBoundingClientRect();
    const o = this.opts; const off = o.offset || 8;
    const pr = this.popup.getBoundingClientRect();
    const sx = window.pageXOffset; const sy = window.pageYOffset;
    let top = rect.bottom + sy + off; let left = rect.left + sx + (rect.width - pr.width) / 2;
    switch (o.placement) {
      case 'top': top = rect.top + sy - pr.height - off; break;
      case 'left': top = rect.top + sy + (rect.height - pr.height) / 2; left = rect.left + sx - pr.width - off; break;
      case 'right': top = rect.top + sy + (rect.height - pr.height) / 2; left = rect.right + sx + off; break;
    }
    if (o.position) { top = o.position.top; left = o.position.left; }
    this.popup.style.top = Math.max(0, top) + 'px'; this.popup.style.left = Math.max(0, left) + 'px';
  }
}

@NgModule({ declarations: [NgPasswordValidatorDirective], exports: [NgPasswordValidatorDirective] })
export class NgPasswordValidatorModule {}
