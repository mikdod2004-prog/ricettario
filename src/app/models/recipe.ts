export type Category = 'antipasti' | 'primi' | 'secondi' | 'dolci';

export type Difficulty = 'facile' | 'media' | 'difficile';

export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  minutes: number;
  servings: number;
  emoji: string;
  color: string;
  publishedAt: string;
  ingredients: Ingredient[];
  steps: string[];
}

/** Le etichette di categoria e difficoltà sono chiavi di traduzione. */
export const CATEGORY_KEYS: Record<Category, string> = {
  antipasti: 'category.antipasti',
  primi: 'category.primi',
  secondi: 'category.secondi',
  dolci: 'category.dolci',
};

export const DIFFICULTY_KEYS: Record<Difficulty, string> = {
  facile: 'difficulty.facile',
  media: 'difficulty.media',
  difficile: 'difficulty.difficile',
};

