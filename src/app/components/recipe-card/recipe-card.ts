import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORY_KEYS, DIFFICULTY_KEYS, Recipe } from '../../models/recipe';
import { RecipeService } from '../../services/recipe.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-recipe-card',
  imports: [RouterLink],
  templateUrl: './recipe-card.html',
  styleUrl: './recipe-card.scss',
})
export class RecipeCard {
  readonly recipe = input.required<Recipe>();

  private readonly recipeService = inject(RecipeService);
  private readonly translation = inject(TranslationService);

  protected readonly isFavorite = computed(() => this.recipeService.isFavorite(this.recipe().id));

  protected categoryLabel(category: Recipe['category']): string {
    return this.translation.t(CATEGORY_KEYS[category]);
  }

  protected difficultyLabel(difficulty: Recipe['difficulty']): string {
    return this.translation.t(DIFFICULTY_KEYS[difficulty]);
  }

  protected tf(key: string, params: Record<string, string | number>): string {
    return this.translation.tf(key, params);
  }

  protected t(key: string): string {
    return this.translation.t(key);
  }

  protected toggleFavorite(): void {
    this.recipeService.toggleFavorite(this.recipe().id);
  }
}

