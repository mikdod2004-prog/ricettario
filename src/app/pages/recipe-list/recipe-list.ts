import { Component, computed, inject, signal } from '@angular/core';
import { RecipeCard } from '../../components/recipe-card/recipe-card';
import { CATEGORY_KEYS, Category, DIFFICULTY_KEYS, Difficulty } from '../../models/recipe';
import { RecipeService } from '../../services/recipe.service';
import { TranslationService } from '../../services/translation.service';

export type SortOption = 'recent' | 'time-asc' | 'time-desc' | 'difficulty';

@Component({
  selector: 'app-recipe-list',
  imports: [RecipeCard],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.scss',
})
export class RecipeList {
  private readonly recipeService = inject(RecipeService);
  private readonly translation = inject(TranslationService);

  protected readonly query = signal('');
  protected readonly category = signal<Category | ''>('');
  protected readonly difficulty = signal<Difficulty | ''>('');
  protected readonly sortBy = signal<SortOption>('recent');

  protected readonly sortOptions: { value: SortOption; key: string }[] = [
    { value: 'recent', key: 'sort.recent' },
    { value: 'time-asc', key: 'sort.timeAsc' },
    { value: 'time-desc', key: 'sort.timeDesc' },
    { value: 'difficulty', key: 'sort.difficulty' },
  ];

  private static readonly DIFFICULTY_ORDER: Record<Difficulty, number> = {
    facile: 0,
    media: 1,
    difficile: 2,
  };

  protected readonly categories = computed(() =>
    (Object.keys(CATEGORY_KEYS) as Category[]).map((value) => ({
      value,
      label: this.translation.t(CATEGORY_KEYS[value]),
    })),
  );

  protected readonly difficulties = computed(() =>
    (Object.keys(DIFFICULTY_KEYS) as Difficulty[]).map((value) => ({
      value,
      label: this.translation.t(DIFFICULTY_KEYS[value]),
    })),
  );

  protected readonly filteredRecipes = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    const difficulty = this.difficulty();
    const sortBy = this.sortBy();

    const filtered = this.recipeService.recipes().filter((recipe) => {
      const matchesQuery =
        query === '' ||
        recipe.title.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(query));
      const matchesCategory = category === '' || recipe.category === category;
      const matchesDifficulty = difficulty === '' || recipe.difficulty === difficulty;
      return matchesQuery && matchesCategory && matchesDifficulty;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'time-asc':
        sorted.sort((a, b) => a.minutes - b.minutes);
        break;
      case 'time-desc':
        sorted.sort((a, b) => b.minutes - a.minutes);
        break;
      case 'difficulty':
        sorted.sort(
          (a, b) =>
            RecipeList.DIFFICULTY_ORDER[a.difficulty] - RecipeList.DIFFICULTY_ORDER[b.difficulty] ||
            a.minutes - b.minutes,
        );
        break;
      case 'recent':
        // Le più recenti prima: le ricette personalizzate (in testa) restano prime.
        sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
        break;
    }
    return sorted;
  });

  protected readonly resultsLabel = computed(() =>
    this.translation.resultsLabel(this.filteredRecipes().length),
  );

  protected readonly hasFilters = computed(
    () => this.query() !== '' || this.category() !== '' || this.difficulty() !== '',
  );

  protected t(key: string): string {
    return this.translation.t(key);
  }

  protected onQueryInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected onCategoryChange(event: Event): void {
    this.category.set((event.target as HTMLSelectElement).value as Category | '');
  }

  protected onDifficultyChange(event: Event): void {
    this.difficulty.set((event.target as HTMLSelectElement).value as Difficulty | '');
  }

  protected onSortChange(event: Event): void {
    this.sortBy.set((event.target as HTMLSelectElement).value as SortOption);
  }

  protected resetFilters(): void {
    this.query.set('');
    this.category.set('');
    this.difficulty.set('');
  }
}
