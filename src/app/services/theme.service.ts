import { effect, Injectable, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const THEME_KEY = 'ricettario.theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly initialTheme = this.loadInitialTheme();

  readonly theme = signal<Theme>(this.initialTheme);

  constructor() {
    effect(() => {
      const theme = this.theme();
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch {
        // Salvataggio non disponibile: il tema resta solo in memoria.
      }
      // Solo la scelta esplicita dell'utente viene scritta sul documento:
      // senza attributo valgono le preferenze di sistema (prefers-color-scheme).
      document.documentElement.dataset['theme'] = theme;
    });
  }

  toggleTheme(): void {
    this.theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
  }

  private loadInitialTheme(): Theme {
    try {
      const raw = localStorage.getItem(THEME_KEY);
      if (raw === 'light' || raw === 'dark') {
        return raw;
      }
    } catch {
      // Storage non disponibile: si usa la preferenza di sistema.
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
