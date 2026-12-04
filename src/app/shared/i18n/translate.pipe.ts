import { ChangeDetectorRef, OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { Subscription } from 'rxjs';
import { I18nService } from './i18n.service';

/** Usage: {{ 'Dashboard' | t }} — shows the given text if no translation exists. */
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform, OnDestroy {
  private sub: Subscription;
  constructor(private i18n: I18nService, cdr: ChangeDetectorRef) {
    this.sub = this.i18n.lang$.subscribe(() => cdr.markForCheck());
  }
  transform(value: string | null | undefined): string {
    return value ? this.i18n.t(value) : (value as string);
  }
  ngOnDestroy() { this.sub.unsubscribe(); }
}
