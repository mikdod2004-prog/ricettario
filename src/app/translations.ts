export type TranslationEntry = { it: string; en: string };

export const TRANSLATIONS: Record<string, TranslationEntry> = {
  // Shell
  'brand.title': { it: 'Il Ricettario', en: 'The Recipe Book' },
  'nav.aria': { it: 'Navigazione principale', en: 'Main navigation' },
  'nav.recipes': { it: 'Ricette', en: 'Recipes' },
  'nav.favorites': { it: 'Preferiti', en: 'Favorites' },
  'nav.about': { it: 'Chi siamo', en: 'About us' },
  'nav.toggle': { it: 'Apri o chiudi il menu', en: 'Open or close the menu' },
  'skip.main': { it: 'Salta al contenuto principale', en: 'Skip to main content' },
  'lang.aria': { it: 'Cambia lingua', en: 'Change language' },
  'theme.toggle': { it: 'Cambia tema chiaro/scuro', en: 'Toggle light/dark theme' },
  'theme.icon': { it: '🌓', en: '🌓' },
  'nav.addRecipe': { it: 'Aggiungi ricetta', en: 'Add recipe' },
  'footer.copyright': {
    it: '© {year} Il Ricettario. Tutti i diritti riservati.',
    en: '© {year} The Recipe Book. All rights reserved.',
  },
  'footer.tagline': {
    it: 'Ricette della tradizione italiana, spiegate passo dopo passo.',
    en: 'Recipes from the Italian tradition, explained step by step.',
  },

  // Browser tab titles
  'title.recipes': { it: 'Ricette | Il Ricettario', en: 'Recipes | The Recipe Book' },
  'title.detail': { it: 'Dettaglio ricetta | Il Ricettario', en: 'Recipe detail | The Recipe Book' },
  'title.favorites': { it: 'Preferiti | Il Ricettario', en: 'Favorites | The Recipe Book' },
  'title.addRecipe': { it: 'Aggiungi ricetta | Il Ricettario', en: 'Add recipe | The Recipe Book' },
  'title.about': { it: 'Chi siamo | Il Ricettario', en: 'About us | The Recipe Book' },
  'title.notFound': { it: 'Pagina non trovata | Il Ricettario', en: 'Page not found | The Recipe Book' },

  // Recipe list
  'list.pageTitle': { it: 'Tutte le ricette', en: 'All recipes' },
  'list.intro': {
    it: 'Cerca tra le ricette della tradizione italiana e salva le tue preferite.',
    en: 'Search traditional Italian recipes and save your favourites.',
  },
  'search.placeholder': {
    it: 'Cerca una ricetta o un ingrediente...',
    en: 'Search for a recipe or an ingredient...',
  },
  'search.aria': { it: 'Cerca una ricetta', en: 'Search for a recipe' },
  'filter.category': { it: 'Filtra per categoria', en: 'Filter by category' },
  'filter.difficulty': { it: 'Filtra per difficoltà', en: 'Filter by difficulty' },
  'filter.allCategories': { it: 'Tutte le categorie', en: 'All categories' },
  'filter.allDifficulties': { it: 'Ogni difficoltà', en: 'Any difficulty' },
  'filter.clear': { it: 'Azzera filtri', en: 'Clear filters' },
  'results.one': { it: '1 ricetta trovata', en: '1 recipe found' },
  'results.other': { it: '{n} ricette trovate', en: '{n} recipes found' },
  'list.empty': {
    it: 'Nessuna ricetta corrisponde ai filtri selezionati.',
    en: 'No recipe matches the selected filters.',
  },
  'list.showAll': { it: 'Mostra tutte le ricette', en: 'Show all recipes' },

  // Sorting
  'sort.label': { it: 'Ordina per', en: 'Sort by' },
  'sort.recent': { it: 'Più recenti', en: 'Newest first' },
  'sort.timeAsc': { it: 'Tempo: più veloci prima', en: 'Time: quickest first' },
  'sort.timeDesc': { it: 'Tempo: più lunghi prima', en: 'Time: longest first' },
  'sort.difficulty': { it: 'Difficoltà: più facili prima', en: 'Difficulty: easiest first' },

  // Add recipe form
  'form.title': { it: 'Aggiungi una ricetta', en: 'Add a recipe' },
  'form.intro': {
    it: 'Compila i campi qui sotto: la ricetta verrà salvata nel tuo browser e comparirà nell’elenco.',
    en: 'Fill in the fields below: the recipe will be saved in your browser and appear in the list.',
  },
  'form.name': { it: 'Titolo', en: 'Title' },
  'form.namePlaceholder': { it: 'Es. Pizza margherita', en: 'E.g. Margherita pizza' },
  'form.description': { it: 'Descrizione', en: 'Description' },
  'form.descriptionPlaceholder': {
    it: 'Una frase che riassume il piatto',
    en: 'A sentence summarising the dish',
  },
  'form.category': { it: 'Categoria', en: 'Category' },
  'form.difficulty': { it: 'Difficoltà', en: 'Difficulty' },
  'form.minutes': { it: 'Tempo di preparazione (minuti)', en: 'Preparation time (minutes)' },
  'form.servings': { it: 'Porzioni', en: 'Servings' },
  'form.emoji': { it: 'Emoji', en: 'Emoji' },
  'form.ingredients': { it: 'Ingredienti', en: 'Ingredients' },
  'form.ingredientName': { it: 'Ingrediente', en: 'Ingredient' },
  'form.ingredientQuantity': { it: 'Quantità', en: 'Quantity' },
  'form.steps': { it: 'Procedimento', en: 'Instructions' },
  'form.step': { it: 'Passo', en: 'Step' },
  'form.addIngredient': { it: '+ Aggiungi ingrediente', en: '+ Add ingredient' },
  'form.addStep': { it: '+ Aggiungi passo', en: '+ Add step' },
  'form.remove': { it: 'Rimuovi', en: 'Remove' },
  'form.removeIngredient': { it: 'Rimuovi ingrediente', en: 'Remove ingredient' },
  'form.removeStep': { it: 'Rimuovi passo', en: 'Remove step' },
  'form.save': { it: 'Salva ricetta', en: 'Save recipe' },
  'form.saved': { it: 'Ricetta salvata!', en: 'Recipe saved!' },
  'form.savedMessage': {
    it: 'La ricetta è stata aggiunta al catalogo del tuo browser.',
    en: 'The recipe has been added to your browser catalogue.',
  },
  'form.goToList': { it: 'Vai alle ricette', en: 'Go to recipes' },
  'form.addAnother': { it: 'Aggiungi un’altra ricetta', en: 'Add another recipe' },
  'form.required': { it: 'Campo obbligatorio', en: 'This field is required' },
  'form.tooShort': { it: 'Troppo corto (minimo {n} caratteri)', en: 'Too short (minimum {n} characters)' },
  'form.min': { it: 'Valore minimo: {n}', en: 'Minimum value: {n}' },
  'form.max': { it: 'Valore massimo: {n}', en: 'Maximum value: {n}' },
  'form.ingredientRequired': { it: 'Inserisci nome e quantità', en: 'Enter both name and quantity' },
  'form.stepRequired': { it: 'Descrivi il passo', en: 'Describe the step' },
  'form.errorSummary': { it: 'Correggi gli errori evidenziati e riprova.', en: 'Fix the highlighted errors and try again.' },

  // Recipe card
  'card.minutes': { it: '{n} min', en: '{n} min' },
  'card.servings': { it: '{n} porzioni', en: '{n} servings' },
  'card.addFavorite': { it: 'Aggiungi ai preferiti', en: 'Add to favourites' },
  'card.removeFavorite': { it: 'Rimuovi dai preferiti', en: 'Remove from favourites' },

  // Recipe detail
  'detail.back': { it: '← Torna alle ricette', en: '← Back to recipes' },
  'detail.time': { it: 'Tempo: {n} min', en: 'Time: {n} min' },
  'detail.servings': { it: 'Porzioni: {n}', en: 'Servings: {n}' },
  'detail.difficulty': { it: 'Difficoltà: {n}', en: 'Difficulty: {n}' },
  'detail.published': { it: 'Pubblicata il', en: 'Published on' },
  'detail.addFavorite': { it: 'Aggiungi ai preferiti', en: 'Add to favourites' },
  'detail.removeFavorite': { it: 'Rimuovi dai preferiti', en: 'Remove from favourites' },
  'detail.ingredients': { it: 'Ingredienti', en: 'Ingredients' },
  'detail.servingsNote': { it: 'Quantità per {n} persone', en: 'Serves {n}' },
  'detail.steps': { it: 'Preparazione', en: 'Instructions' },
  'detail.notFoundTitle': { it: 'Ricetta non trovata', en: 'Recipe not found' },
  'detail.notFoundMessage': {
    it: 'La ricetta che cerchi non esiste o è stata rimossa.',
    en: 'The recipe you are looking for does not exist or has been removed.',
  },
  'detail.backToList': { it: "Torna all'elenco", en: 'Back to the list' },

  // Favorites
  'favorites.title': { it: 'Le tue ricette preferite', en: 'Your favourite recipes' },
  'favorites.intro': {
    it: 'Qui trovi le ricette che hai salvato. I preferiti restano memorizzati nel tuo browser.',
    en: 'Here you find the recipes you saved. Favourites are stored in your browser.',
  },
  'favorites.empty': {
    it: 'Non hai ancora salvato nessuna ricetta. Esplora il catalogo e tocca il cuore per aggiungerla.',
    en: 'You have not saved any recipe yet. Browse the catalogue and tap the heart to add one.',
  },
  'favorites.goToList': { it: 'Vai alle ricette', en: 'Go to recipes' },

  // About
  'about.title': { it: 'Chi siamo', en: 'About us' },
  'about.p1': {
    it: 'Il Ricettario è un piccolo catalogo di ricette della tradizione italiana, pensato per chi vuole cucinare piatti semplici e genuini senza perdersi in istruzioni complicate.',
    en: 'The Recipe Book is a small catalogue of traditional Italian recipes, for anyone who wants to cook simple, wholesome dishes without getting lost in complicated instructions.',
  },
  'about.p2': {
    it: 'Ogni ricetta indica il tempo di preparazione, il numero di porzioni e il livello di difficoltà, così puoi scegliere il piatto giusto per la tua giornata. Puoi cercare per nome o per ingrediente e salvare le ricette che ti piacciono tra i preferiti.',
    en: 'Every recipe shows the preparation time, the number of servings and the difficulty level, so you can pick the right dish for your day. You can search by name or ingredient and save the recipes you like to your favourites.',
  },
  'about.p3': {
    it: 'Questo sito è un progetto didattico: i contenuti sono di esempio e non è collegato a nessun servizio reale. Per segnalazioni o suggerimenti scrivi a info@ilricettario.example.',
    en: 'This website is an educational project: the content is sample data and it is not connected to any real service. For feedback or suggestions write to info@ilricettario.example.',
  },

  // Not found
  'notFound.title': { it: 'Pagina non trovata', en: 'Page not found' },
  'notFound.message': {
    it: "L'indirizzo che hai aperto non esiste. Torna al catalogo per continuare a sfogliare le ricette.",
    en: 'The address you opened does not exist. Go back to the catalogue to keep browsing the recipes.',
  },
  'notFound.goToList': { it: 'Vai alle ricette', en: 'Go to recipes' },

  // Categories
  'category.antipasti': { it: 'Antipasti', en: 'Appetizers' },
  'category.primi': { it: 'Primi piatti', en: 'First courses' },
  'category.secondi': { it: 'Secondi piatti', en: 'Main courses' },
  'category.dolci': { it: 'Dolci', en: 'Desserts' },

  // Difficulties
  'difficulty.facile': { it: 'Facile', en: 'Easy' },
  'difficulty.media': { it: 'Media', en: 'Medium' },
  'difficulty.difficile': { it: 'Difficile', en: 'Hard' },
};

