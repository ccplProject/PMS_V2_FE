import { Injectable, Injector } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize, share } from 'rxjs/operators';
import Swal from "sweetalert2";
import { environment } from '../environments/environment';
import { clearDropdownCache } from './shared/Dropdown/dropdown-cache';

/*
 * ---- OLD intercept() (kept for reference) ----
 *   intercept(req, next) {
 *     this.createOnline$().subscribe(async function (isOnline) { let data = await isOnline; if (data == false) { return false; } });
 *     let token = localStorage.getItem('token');
 *     req = req.clone({ setHeaders: { "Content-Type": "application/json; charset=utf-8", Accept: "application/json", Authorization: `Bearer ${token}` } });
 *     return next.handle(req);
 *   }
 * Problems fixed below:
 *  1. createOnline$().subscribe() ran on EVERY request and was never unsubscribed -> one new window 'online'/'offline'
 *     listener per request (memory leak, pages got slower the longer the session). Its result was ignored anyway.
 *  2. The JWT was also sent to external servers (paysuk.unishivaji.ac.in ...). Now only sent to our own API.
 *  3. An expired/invalid token now sends the user to the login page (the API now answers 401).
 *  4. Double click on Submit/Approve sent the same POST twice (duplicate proposals/payments).
 *  5. Dropdown cache is cleared after any write.
 */
// Money fields that can never be negative / non-numeric (mirrors the server-side AmountSanityInterceptor)
const AMOUNT_KEYS = new Set(['ITEM_COST', 'TRAN_AMOUNT', 'APPROX_EXPENDITURE', 'ACTUAL_EXPENDITURE', 'DEPOSIT_AMOUNT', 'ALLOWANCE_AMOUNT',
  'ITEM_SANC_COST', 'ITEM_SANC_COST_TOTAL', 'SANCTION_YEAR_AMOUNT', 'TOTAL_SANCTION_AMT', 'TOTAL_PAYMENT', 'FELLOWSHIP']);

function findBadAmount(node: any, depth = 0): string | null {
  if (depth > 6 || node == null || typeof node !== 'object') { return null; }
  if (Array.isArray(node)) {
    for (const x of node) { const r = findBadAmount(x, depth + 1); if (r) { return r; } }
    return null;
  }
  for (const key of Object.keys(node)) {
    const v = node[key];
    if (AMOUNT_KEYS.has(key)) {
      if (v === null || v === undefined || v === '') { continue; }
      const n = Number(typeof v === 'string' ? v.replace(/,/g, '') : v);
      if (!Number.isFinite(n) || n < 0) { return key; }
    } else if (v && typeof v === 'object') {
      const r = findBadAmount(v, depth + 1); if (r) { return r; }
    }
  }
  return null;
}

@Injectable()
export class UserAuthInterceptor implements HttpInterceptor {

  /** identical POST/PUT/DELETE requests that are still running (double-click protection) */
  private inflight = new Map<string, Observable<HttpEvent<any>>>();
  private redirecting = false;

  constructor(private injector: Injector) { }

  private isOurApi(url: string): boolean {
    const a = environment.base_url;
    const b = (environment as any).base_url1;
    return !/^https?:\/\//i.test(url) || (!!a && url.startsWith(a)) || (!!b && url.startsWith(b));
  }

  private bodyKey(body: any): string {
    let s = '';
    try { s = typeof body === 'string' ? body : JSON.stringify(body); } catch { s = String(Math.random()); }
    s = s || '';
    // cheap FNV-1a hash so we do not keep huge base64 bodies as map keys
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return s.length + ':' + (h >>> 0);
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const ours = this.isOurApi(req.url);
    const token = localStorage.getItem('token');
    const headers: any = {
      "Content-Type": "application/json; charset=utf-8",
      Accept: "application/json",
    };
    if (ours) {
      headers.Authorization = `Bearer ${token}`;
    }
    req = req.clone({ setHeaders: headers });

    const isWrite = ours && req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS';
    if (isWrite) {
      // NEW: stop an invalid (negative / non-numeric) amount before it is sent
      const badKey = findBadAmount(req.body);
      if (badKey) {
        Swal.fire({ icon: 'warning', title: 'Invalid amount', text: 'Please enter a valid amount (it cannot be negative or contain letters).' });
        return throwError(() => new HttpErrorResponse({ status: 400, statusText: 'Invalid amount', url: req.url, error: { message: 'Invalid amount: ' + badKey } }));
      }
      clearDropdownCache();
    }

    let stream$: Observable<HttpEvent<any>>;
    if (isWrite) {
      const key = req.method + '|' + req.urlWithParams + '|' + this.bodyKey(req.body);
      const running = this.inflight.get(key);
      if (running) {
        return running; // same request already in progress: share its result instead of sending it twice
      }
      stream$ = next.handle(req).pipe(finalize(() => this.inflight.delete(key)), share());
      this.inflight.set(key, stream$);
    } else {
      stream$ = next.handle(req);
    }

    return stream$.pipe(
      catchError((err: any) => {
        if (ours && err instanceof HttpErrorResponse && err.status === 401 && !req.url.endsWith('/auth/login')) {
          this.sessionExpired();
        }
        return throwError(() => err);
      })
    );
  }

  private sessionExpired() {
    if (this.redirecting) { return; }
    this.redirecting = true;
    try { localStorage.removeItem('token'); localStorage.removeItem('user'); } catch { }
    Swal.fire({ icon: 'warning', title: 'Session expired', text: 'Please login again.' }).then(() => {
      this.redirecting = false;
      this.injector.get(Router).navigate(['/auth/login/simple']);
    });
  }
}
