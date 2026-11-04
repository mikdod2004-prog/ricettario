import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORY_KEYS, DIFFICULTY_KEYS } from '../../models/recipe';
import { RecipeService } from '../../services/recipe.service';
import { TranslationService } from '../../services/translation.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-recipe-detail',
  imports: [DatePipe, RouterLink],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.scss',
})
export class RecipeDetail {
  // Il parametro :id della rotta arriva qui grazie a withComponentInputBinding().
  readonly id = input<string>();

  private readonly recipeService = inject(RecipeService);
  private readonly translation = inject(TranslationService);
  private readonly languageService = inject(LanguageService);

  protected readonly locale = this.languageService.locale;
  protected readonly recipe = computed(() => this.recipeService.getById(this.id()));
  protected readonly isFavorite = computed(() => {
    const recipe = this.recipe();
    return recipe ? this.recipeService.isFavorite(recipe.id) : false;
  });

  protected t(key: string): string {
    return this.translation.t(key);
  }

  protected tf(key: string, params: Record<string, string | number>): string {
    return this.translation.tf(key, params);
  }

  protected categoryLabel(category: keyof typeof CATEGORY_KEYS): string {
    return this.translation.t(CATEGORY_KEYS[category]);
  }

  protected difficultyLabel(difficulty: keyof typeof DIFFICULTY_KEYS): string {
    return this.translation.t(DIFFICULTY_KEYS[difficulty]);
  }

  protected toggleFavorite(): void {
    const recipe = this.recipe();
    if (recipe) {
      this.recipeService.toggleFavorite(recipe.id);
    }
  }
}

