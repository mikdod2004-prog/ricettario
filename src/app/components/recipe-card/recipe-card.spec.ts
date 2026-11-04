import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RecipeCard } from './recipe-card';
import { LanguageService } from '../../services/language.service';
import { Recipe } from '../../models/recipe';

const RECIPE: Recipe = {
  id: 'test-recipe',
  title: 'Ricetta di prova',
  description: 'Una descrizione di prova per il test della card.',
  category: 'primi',
  difficulty: 'facile',
  minutes: 20,
  servings: 2,
  emoji: '🍲',
  color: '#e8d9c5',
  publishedAt: '2026-01-01',
  ingredients: [{ name: 'Acqua', quantity: '1 litro' }],
  steps: ['Versa l’acqua.'],
};

describe('RecipeCard', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [RecipeCard],
      providers: [provideRouter([])],
    });
  });

  it('mostra titolo, categoria e difficoltà della ricetta', async () => {
    const fixture = TestBed.createComponent(RecipeCard);
    fixture.componentRef.setInput('recipe', RECIPE);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h3')?.textContent).toContain('Ricetta di prova');
    expect(element.textContent).toContain('Primi piatti');
    expect(element.textContent).toContain('Facile');
    expect(element.textContent).toContain('20 min');
  });

  it('traduce la categoria quando la lingua diventa inglese', async () => {
    TestBed.inject(LanguageService).setLanguage('en');
    const fixture = TestBed.createComponent(RecipeCard);
    fixture.componentRef.setInput('recipe', RECIPE);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('First courses');
    expect(element.textContent).toContain('Easy');
  });

  it('aggiunge la ricetta ai preferiti al click sul cuore', async () => {
    const fixture = TestBed.createComponent(RecipeCard);
    fixture.componentRef.setInput('recipe', RECIPE);
    await fixture.whenStable();

    const service = TestBed.inject(RecipeService);
    const button = (fixture.nativeElement as HTMLElement).querySelector('.favorite') as HTMLButtonElement;
    button.click();

    expect(service.isFavorite('test-recipe')).toBeTrue();
  });
});
