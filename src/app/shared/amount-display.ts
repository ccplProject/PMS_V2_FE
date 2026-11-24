/**
 * Amount DISPLAY helper (design only - it never changes what a form stores or submits).
 *
 *  1. Amount boxes that are NOT being edited show the Indian grouping (12,34,567.00). They are re-formatted automatically whenever
 *     Angular writes a new value, and put back to the plain number the moment the box gets the focus (so every handler that reads
 *     the box while it is being edited still sees a plain number).
 *  2. While someone TYPES in an editable amount box, a small floating hint shows the amount in Indian grouping
 *     ("Rs 1,00,000.00") under the box. The typed value itself is left exactly as typed, because several pages read
 *     `$event.target.value` as a plain number.
 */
const AMT = /(amount|amt|cost|expend|balance|sanction|payment|deposit|salary|fellowship|stipend|budget|price|total|grant|received|allowance|fare|honorarium)/i;
const NOT = /(name|date|status|code|head|type|mode|\bno\b|number|year|period|duration|remark|title|word|count|days|search|filter)/i;
const PLAIN = /^-?\d+(\.\d+)?$/;

function isAmountInput(el: any): el is HTMLInputElement {
  if (!el || el.tagName !== 'INPUT') { return false; }
  const t = (el.type || 'text').toLowerCase();
  if (t !== 'text' && t !== 'number') { return false; }
  const key = (el.getAttribute('formcontrolname') || el.getAttribute('name') || el.id || '');
  return !!key && AMT.test(key) && !NOT.test(key);
}
function inr(n: number, d = 2): string { return n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function decimalsOf(raw: string): number { const i = raw.indexOf('.'); return i < 0 ? 2 : Math.max(2, Math.min(4, raw.length - i - 1)); }

export function startAmountDisplay() {
  if ((window as any).__pmsAmountDisplay) { return; }
  (window as any).__pmsAmountDisplay = true;

  // ---------- 1) read-only / disabled boxes ----------
  const sweep = () => {
    document.querySelectorAll('input').forEach((el: any) => {
      if (!isAmountInput(el) || el === document.activeElement) { return; }
      const formatted = el.getAttribute('data-pms-fmt') === '1';
      const v = String(el.value || '').trim();
      if (PLAIN.test(v) && el.type === 'text') {          // not focused + plain number -> show with Indian grouping
        el.value = inr(Number(v), decimalsOf(v));
        el.setAttribute('data-pms-fmt', '1');
      } else if (formatted && !v) {
        el.removeAttribute('data-pms-fmt');
      }
    });
  };
  window.setInterval(sweep, 700);

  // ---------- 2) typing hint ----------
  let hint: HTMLDivElement | null = null;
  const ensureHint = () => {
    if (hint) { return hint; }
    hint = document.createElement('div');
    hint.setAttribute('aria-hidden', 'true');
    hint.style.cssText = 'position:fixed;z-index:2000;display:none;padding:3px 10px;border-radius:8px;background:#1f2937;color:#fff;font:600 12px/1.5 Inter,system-ui,sans-serif;box-shadow:0 6px 16px rgba(16,24,40,.25);pointer-events:none;font-variant-numeric:tabular-nums;white-space:nowrap';
    document.body.appendChild(hint);
    return hint;
  };
  const show = (el: HTMLInputElement) => {
    const raw = String(el.value || '').replace(/,/g, '').trim();
    const h = ensureHint();
    if (!raw || !isFinite(Number(raw))) { h.style.display = 'none'; return; }
    const r = el.getBoundingClientRect();
    h.textContent = '₹ ' + inr(Number(raw), decimalsOf(raw));
    h.style.left = Math.max(8, r.right - 140) + 'px';
    h.style.top = (r.bottom + 4) + 'px';
    h.style.display = 'block';
  };
  document.addEventListener('focusin', (e: any) => {
    const el = e.target;
    if (isAmountInput(el) && el.getAttribute('data-pms-fmt') === '1') { el.value = String(el.value).replace(/,/g, ''); el.removeAttribute('data-pms-fmt'); }
    if (isAmountInput(el) && !el.disabled && !el.readOnly) { show(el); } else if (hint) { hint.style.display = 'none'; }
  }, true);
  document.addEventListener('input', (e: any) => { if (isAmountInput(e.target) && !e.target.disabled && !e.target.readOnly) { show(e.target); } }, true);
  document.addEventListener('focusout', () => { if (hint) { hint.style.display = 'none'; } }, true);
}
