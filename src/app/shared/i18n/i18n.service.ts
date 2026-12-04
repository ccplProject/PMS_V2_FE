import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MR } from './mr';

export type Lang = 'en' | 'mr';
export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' },
];

const STORAGE_KEY = 'pms_lang';
const DICTIONARIES: { [lang: string]: { [key: string]: string } } = { mr: MR };

/**
 * Lightweight i18n. The English text in templates is the key; if no
 * translation exists the original text is shown (so nothing breaks).
 * To add a language: create its dictionary, register it in DICTIONARIES + LANGUAGES.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly _lang$ = new BehaviorSubject<Lang>(this.load());
  readonly lang$ = this._lang$.asObservable();

  get lang(): Lang { return this._lang$.value; }

  setLang(lang: Lang) {
    if (lang === this._lang$.value) return;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { }
    document.documentElement.lang = lang;
    this._lang$.next(lang);
  }

  t(text: string): string {
    if (!text) return text;
    const dict = DICTIONARIES[this._lang$.value];
    if (!dict) return text;
    return dict[text] ?? dict[text.trim()] ?? text;
  }

  private load(): Lang {
    let lang: string | null = null;
    try { lang = localStorage.getItem(STORAGE_KEY); } catch { }
    const valid: Lang = lang === 'mr' ? 'mr' : 'en';
    document.documentElement.lang = valid;
    return valid;
  }
}
