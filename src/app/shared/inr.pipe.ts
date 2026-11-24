import { Pipe, PipeTransform } from '@angular/core';

/**
 * Indian digit grouping for amounts:  1234567.5 -> 12,34,567.50   (display only - the stored value is never changed).
 * Text / empty values are returned untouched.   Usage:  {{ row.ITEM_COST | inr }}   or  {{ x | inr:0 }} for no decimals.
 */
@Pipe({ name: 'inr', standalone: true })
export class InrPipe implements PipeTransform {
  transform(value: any, decimals = 2): any {
    if (value === null || value === undefined || value === '') { return value; }
    const n = typeof value === 'number' ? value : Number(String(value).replace(/,/g, '').trim());
    if (!isFinite(n) || String(value).trim() === '') { return value; }
    return n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }
}
