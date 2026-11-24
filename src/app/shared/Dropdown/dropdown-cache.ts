import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, shareReplay, tap } from 'rxjs/operators';

/**
 * Small in-memory cache for dropdown / master-list GET requests.
 * Why: every page re-downloaded the same master lists (department, scheme, heads, banks...) and the bank/payment
 * lists come from an external server, so pages with many dropdowns were slow.
 *
 * - Cache lives only in the browser tab (cleared on refresh/logout).
 * - Any write (POST/PUT/DELETE) to our API clears it (see UserAuthInterceptor), so a freshly added master record
 *   shows up in the next dropdown.
 * - Every subscriber gets its own copy, so a component that edits the list cannot corrupt the cache.
 */
const TTL_API = 5 * 60 * 1000;       // our own API
const TTL_EXTERNAL = 30 * 60 * 1000; // external bank/payment lists
const store = new Map<string, { at: number; ttl: number; obs: Observable<any> }>();

export function cachedGet<T = any>(http: HttpClient, url: string): Observable<T> {
  const hit = store.get(url);
  if (hit && Date.now() - hit.at < hit.ttl) {
    return hit.obs.pipe(map(v => clone(v)));
  }
  const external = /^https?:\/\//i.test(url) && !url.includes(location.host) && !/localhost|192\.168\./.test(url) && url.includes('paysuk');
  const obs = http.get<T>(url).pipe(
    tap({ error: () => store.delete(url) }),
    shareReplay({ bufferSize: 1, refCount: false })
  );
  store.set(url, { at: Date.now(), ttl: external ? TTL_EXTERNAL : TTL_API, obs });
  return obs.pipe(map(v => clone(v)));
}

export function clearDropdownCache(): void {
  store.clear();
}

function clone<T>(v: T): T {
  try { return v == null ? v : JSON.parse(JSON.stringify(v)); } catch { return v; }
}
