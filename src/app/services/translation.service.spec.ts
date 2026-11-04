import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';
import { TranslationService } from './translation.service';

describe('TranslationService', () => {
  let service: TranslationService;
  let languageService: LanguageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TranslationService);
    languageService = TestBed.inject(LanguageService);
  });

  it('traduce una chiave in italiano per impostazione predefinita', () => {
    expect(service.t('nav.recipes')).toBe('Ricette');
  });

  it('traduce una chiave in inglese quando la lingua cambia', () => {
    languageService.setLanguage('en');
    expect(service.t('nav.recipes')).toBe('Recipes');
  });

  it('restituisce la chiave stessa se non esiste', () => {
    expect(service.t('chiave.inesistente')).toBe('chiave.inesistente');
  });

  it('sostituisce i segnaposto con i parametri', () => {
    expect(service.tf('results.other', { n: 3 })).toBe('3 ricette trovate');
    languageService.setLanguage('en');
    expect(service.tf('results.other', { n: 3 })).toBe('3 recipes found');
  });

  it('usa il singolare per il conteggio 1', () => {
    expect(service.resultsLabel(1)).toBe('1 ricetta trovata');
    languageService.setLanguage('en');
    expect(service.resultsLabel(1)).toBe('1 recipe found');
  });

  it('usa il plurale per i conteggi diversi da 1', () => {
    expect(service.resultsLabel(0)).toBe('0 ricette trovate');
    expect(service.resultsLabel(12)).toBe('12 ricette trovate');
  });
});
