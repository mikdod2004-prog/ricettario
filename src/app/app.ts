import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Language, LanguageService } from './services/language.service';
import { RecipeService } from './services/recipe.service';
import { ThemeService } from './services/theme.service';
import { TranslationService } from './services/translation.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly recipeService = inject(RecipeService);
  protected readonly translation = inject(TranslationService);
  protected readonly languageService = inject(LanguageService);
  protected readonly themeService = inject(ThemeService);
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);

  protected t(key: string): string {
    return this.translation.t(key);
  }

  protected tf(key: string, params: Record<string, string | number>): string {
    return this.translation.tf(key, params);
  }

  protected setLanguage(language: Language): void {
    this.languageService.setLanguage(language);
  }

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}

