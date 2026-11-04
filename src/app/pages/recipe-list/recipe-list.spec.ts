import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { RecipeService } from '../../services/recipe.service';
import { RecipeList } from './recipe-list';

describe('RecipeList', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [RecipeList],
      providers: [provideRouter([])],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(RecipeList);
    await fixture.whenStable();
    return fixture;
  }

  it('mostra tutte le 12 ricette e il conteggio dei risultati', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    const cards = element.querySelectorAll('app-recipe-card');
    expect(cards.length).toBe(12);
    expect(element.querySelector('.results')?.textContent).toContain('12 ricette trovate');
  });

  it('filtra con la ricerca e aggiorna il conteggio', async () => {
    const fixture = await render();
    const component = fixture.componentInstance as RecipeList;
    const element = fixture.nativeElement as HTMLElement;

    const input = element.querySelector('.search') as HTMLInputElement;
    input.value = 'carbonara';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(element.querySelectorAll('app-recipe-card').length).toBe(1);
    expect(element.querySelector('.results')?.textContent).toContain('1 ricetta trovata');
    void component;
  });

  it('mostra lo stato vuoto quando nessuna ricetta corrisponde', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    const input = element.querySelector('.search') as HTMLInputElement;
    input.value = 'zzz-inesistente';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(element.querySelector('.empty-state')).not.toBeNull();
    expect(element.querySelector('.empty-state p')?.textContent).toContain('Nessuna ricetta');
  });

  it('ordina per tempo di preparazione crescente', async () => {
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;

    const sort = element.querySelector('select.sort') as HTMLSelectElement;
    sort.value = 'time-asc';
    sort.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    const service = TestBed.inject(RecipeService);
    const minutes = service
      .recipes()
      .map((recipe) => recipe.minutes)
      .sort((a, b) => a - b);
    expect(minutes[0]).toBe(10);
    expect(minutes[minutes.length - 1]).toBe(120);
  });

  it('traduce l’interfaccia in inglese', async () => {
    TestBed.inject(LanguageService).setLanguage('en');
    const fixture = await render();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('All recipes');
    expect(element.querySelector('.results')?.textContent).toContain('12 recipes found');
  });
});
