import { registerLocaleData } from '@angular/common';
import localeEn from '@angular/common/locales/en';
import localeIt from '@angular/common/locales/it';
import {
  ApplicationConfig,
  inject,
  Injectable,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TitleStrategy, provideRouter, RouterStateSnapshot, withComponentInputBinding } from '@angular/router';
import { TranslationService } from './services/translation.service';
import { routes } from './app.routes';

registerLocaleData(localeIt);
registerLocaleData(localeEn);

/** Titolo della scheda del browser tradotto nella lingua corrente. */
@Injectable({ providedIn: 'root' })
export class TranslatedTitleStrategy extends TitleStrategy {
  private readonly translation = inject(TranslationService);
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const key: string | undefined = this.buildTitle(snapshot);
    if (key) {
      this.title.setTitle(this.translation.t(key));
    }
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    { provide: LOCALE_ID, useValue: 'it-IT' },
    { provide: TitleStrategy, useClass: TranslatedTitleStrategy },
  ],
};

