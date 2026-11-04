import { inject, Injectable } from '@angular/core';
import { TRANSLATIONS } from '../translations';
import { Language, LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly languageService = inject(LanguageService);

  readonly language = this.languageService.language;

  /** Traduce una chiave nella lingua corrente. */
  t(key: string): string {
    const entry = TRANSLATIONS[key];
    if (!entry) {
      return key;
    }
    return entry[this.language()] ?? entry.it;
  }

  /** Traduce una chiave sostituendo i segnaposto `{nome}` con i valori dati. */
  tf(key: string, params: Record<string, string | number>): string {
    let text = this.t(key);
    for (const [name, value] of Object.entries(params)) {
      text = text.replace(new RegExp(`\\{${name}\\}`, 'g'), String(value));
    }
    return text;
  }

  /** Etichetta "n ricette trovate" con il plurale corretto in entrambe le lingue. */
  resultsLabel(count: number): string {
    return count === 1 ? this.t('results.one') : this.tf('results.other', { n: count });
  }

  currentLanguage(): Language {
    return this.language();
  }
}
