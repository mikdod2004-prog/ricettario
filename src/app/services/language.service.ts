import { effect, Injectable, signal, computed } from '@angular/core';

export type Language = 'it' | 'en';

const LANGUAGE_KEY = 'ricettario.language';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly initialLanguage = this.loadInitialLanguage();

  readonly language = signal<Language>(this.initialLanguage);

  readonly locale = computed<'it-IT' | 'en-US'>(() => (this.language() === 'it' ? 'it-IT' : 'en-US'));

  constructor() {
    effect(() => {
      const language = this.language();
      try {
        localStorage.setItem(LANGUAGE_KEY, language);
      } catch {
        // Salvataggio non disponibile: la lingua resta solo in memoria.
      }
      document.documentElement.lang = language;
    });
  }

  setLanguage(language: Language): void {
    this.language.set(language);
  }

  private loadInitialLanguage(): Language {
    try {
      const raw = localStorage.getItem(LANGUAGE_KEY);
      if (raw === 'it' || raw === 'en') {
        return raw;
      }
    } catch {
      // Storage non disponibile: si usa la lingua predefinita.
    }
    return 'it';
  }
}
