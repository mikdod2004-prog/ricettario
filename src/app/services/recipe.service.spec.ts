import { TestBed } from '@angular/core/testing';
import { RecipeService } from './recipe.service';
import { TranslationService } from './translation.service';
import { LanguageService } from './language.service';

describe('RecipeService', () => {
  let service: RecipeService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(RecipeService);
  });

  it('espone le 12 ricette di esempio in italiano', () => {
    expect(service.recipes().length).toBe(12);
    expect(service.recipes()[0].title).toBe('Bruschetta al pomodoro');
  });

  it('traduce i contenuti in inglese quando la lingua cambia', () => {
    TestBed.inject(LanguageService).setLanguage('en');
    expect(service.recipes()[0].title).toBe('Tomato bruschetta');
    expect(service.recipes()[0].ingredients[0].name).toBe('Country-style bread');
  });

  it('trova una ricetta per id', () => {
    expect(service.getById('tiramisu')?.title).toBe('Tiramisù');
    expect(service.getById('inesistente')).toBeUndefined();
  });

  it('aggiunge e rimuove i preferiti', () => {
    expect(service.isFavorite('tiramisu')).toBeFalse();
    service.toggleFavorite('tiramisu');
    expect(service.isFavorite('tiramisu')).toBeTrue();
    expect(service.favoritesCount()).toBe(1);
    expect(service.favorites()[0].id).toBe('tiramisu');
    service.toggleFavorite('tiramisu');
    expect(service.isFavorite('tiramisu')).toBeFalse();
    expect(service.favoritesCount()).toBe(0);
  });

  it('persiste i preferiti nel localStorage', () => {
    service.toggleFavorite('caprese');
    expect(localStorage.getItem('ricettario.favorites')).toBe(JSON.stringify(['caprese']));
  });

  it('carica i preferiti salvati dal localStorage', () => {
    localStorage.setItem('ricettario.favorites', JSON.stringify(['tiramisu']));
    const reloaded = TestBed.inject(RecipeService);
    expect(reloaded.isFavorite('tiramisu')).toBeTrue();
  });

  it('aggiunge una ricetta personalizzata e la persiste', () => {
    const recipe = {
      id: 'custom-1',
      title: 'Ricetta di prova',
      description: 'Una descrizione abbastanza lunga per il test.',
      category: 'primi' as const,
      difficulty: 'facile' as const,
      minutes: 20,
      servings: 2,
      emoji: '🍲',
      color: '#e8d9c5',
      publishedAt: '2026-01-01',
      ingredients: [{ name: 'Acqua', quantity: '1 litro' }],
      steps: ['Versa l’acqua.'],
    };

    service.addRecipe(recipe);

    expect(service.recipes().length).toBe(13);
    expect(service.recipes()[0].title).toBe('Ricetta di prova');
    expect(JSON.parse(localStorage.getItem('ricettario.customRecipes') ?? '[]')).toHaveLength(1);
  });
});
