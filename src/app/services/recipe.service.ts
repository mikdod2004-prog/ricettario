import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { RECIPES } from '../data/recipes';
import { RECIPE_TRANSLATIONS_EN } from '../data/recipe-translations';
import { Recipe } from '../models/recipe';
import { TranslationService } from './translation.service';

const FAVORITES_KEY = 'ricettario.favorites';
const CUSTOM_RECIPES_KEY = 'ricettario.customRecipes';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private readonly translationService = inject(TranslationService);

  private readonly allRecipes = signal<Recipe[]>([...this.loadCustomRecipes(), ...RECIPES]);
  private readonly favoriteIds = signal<string[]>(this.loadFavorites());

  /** Ricette nella lingua corrente (i contenuti EN vengono dalla tabella di traduzione). */
  readonly recipes = computed<Recipe[]>(() => {
    const language = this.translationService.language();
    if (language !== 'en') {
      return this.allRecipes();
    }
    return this.allRecipes().map((recipe) => {
      const translation = RECIPE_TRANSLATIONS_EN[recipe.id];
      return translation ? { ...recipe, ...translation } : recipe;
    });
  });

  readonly favorites = computed(() =>
    this.recipes().filter((recipe) => this.favoriteIds().includes(recipe.id)),
  );

  readonly favoritesCount = computed(() => this.favoriteIds().length);

  constructor() {
    effect(() => {
      this.saveFavorites(this.favoriteIds());
    });
  }

  getById(id: string | undefined): Recipe | undefined {
    return this.recipes().find((recipe) => recipe.id === id);
  }

  isFavorite(id: string): boolean {
    return this.favoriteIds().includes(id);
  }

  toggleFavorite(id: string): void {
    this.favoriteIds.update((ids) =>
      ids.includes(id) ? ids.filter((current) => current !== id) : [...ids, id],
    );
  }

  /** Aggiunge una ricetta creata dall'utente e la persiste nel browser. */
  addRecipe(recipe: Recipe): void {
    this.allRecipes.update((recipes) => [recipe, ...recipes]);
    try {
      const custom = this.allRecipes().filter((current) => !RECIPES.some((base) => base.id === current.id));
      localStorage.setItem(CUSTOM_RECIPES_KEY, JSON.stringify(custom));
    } catch {
      // Salvataggio non disponibile: la ricetta resta solo in memoria.
    }
  }

  private loadFavorites(): string[] {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
    } catch {
      return [];
    }
  }

  private loadCustomRecipes(): Recipe[] {
    try {
      const raw = localStorage.getItem(CUSTOM_RECIPES_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(
        (item): item is Recipe =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as Recipe).id === 'string' &&
          typeof (item as Recipe).title === 'string',
      );
    } catch {
      return [];
    }
  }

  private saveFavorites(ids: string[]): void {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
    } catch {
      // Salvataggio non disponibile: i preferiti restano solo in memoria.
    }
  }
}
