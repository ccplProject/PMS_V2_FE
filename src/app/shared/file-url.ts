/**
 * Adds the logged-in user's JWT to a link to an uploaded document so the backend can verify who opens it
 * (iframes, <img> and new browser tabs cannot send an Authorization header).
 * Only our own API links are changed; data:/blob:/external links and links that already have a token are returned as is.
 */
import { environment } from '../../environments/environment';

export function withFileToken(url: string): string {
  try {
    if (!url || typeof url !== 'string') { return url; }
    if (/^(data:|blob:)/i.test(url) || url.includes('access_token=')) { return url; }
    const base = environment.base_url;
    const base1 = (environment as any).base_url1;
    if (!((base && url.startsWith(base)) || (base1 && url.startsWith(base1)))) { return url; }
    const token = localStorage.getItem('token');
    if (!token) { return url; }
    return url + (url.includes('?') ? '&' : '?') + 'access_token=' + encodeURIComponent(token);
  } catch {
    return url;
  }
}
