import { Ingredient } from '../models/recipe';

export interface RecipeTranslation {
  title: string;
  description: string;
  ingredients: Ingredient[];
  steps: string[];
}

/** Traduzioni inglesi dei contenuti delle ricette, indicizzate per id. */
export const RECIPE_TRANSLATIONS_EN: Record<string, RecipeTranslation> = {
  'bruschetta-al-pomodoro': {
    title: 'Tomato bruschetta',
    description: 'Toasted bread with fresh tomatoes, garlic, basil and a drizzle of extra virgin olive oil.',
    ingredients: [
      { name: 'Country-style bread', quantity: '4 slices' },
      { name: 'Ripe tomatoes', quantity: '400 g' },
      { name: 'Garlic', quantity: '1 clove' },
      { name: 'Fresh basil', quantity: '6 leaves' },
      { name: 'Extra virgin olive oil', quantity: '4 tablespoons' },
      { name: 'Salt', quantity: 'to taste' },
    ],
    steps: [
      'Dice the tomatoes and put them in a bowl with salt, torn basil and half of the oil.',
      'Toast the bread slices on a grill or in the oven until golden.',
      'Rub the garlic clove over the bread while it is still warm.',
      'Spoon the tomatoes onto the bread, dress with the remaining oil and serve right away.',
    ],
  },
  caprese: {
    title: 'Caprese salad',
    description: 'Mozzarella, tomato and basil: the classic summer appetizer that needs no cooking.',
    ingredients: [
      { name: 'Buffalo mozzarella', quantity: '250 g' },
      { name: 'Beefsteak tomatoes', quantity: '2' },
      { name: 'Fresh basil', quantity: '8 leaves' },
      { name: 'Extra virgin olive oil', quantity: '3 tablespoons' },
      { name: 'Oregano and salt', quantity: 'to taste' },
    ],
    steps: [
      'Slice the tomatoes and the mozzarella into slices of the same thickness.',
      'Arrange the slices alternately on a serving plate, tucking in the basil leaves.',
      'Dress with oil, salt and a pinch of oregano.',
      'Let it rest for five minutes before serving.',
    ],
  },
  'spaghetti-alla-carbonara': {
    title: 'Spaghetti alla carbonara',
    description: 'Eggs, crispy guanciale and pecorino romano for a creamy first course, with no cream.',
    ingredients: [
      { name: 'Spaghetti', quantity: '400 g' },
      { name: 'Guanciale', quantity: '150 g' },
      { name: 'Egg yolks', quantity: '4' },
      { name: 'Whole egg', quantity: '1' },
      { name: 'Grated pecorino romano', quantity: '80 g' },
      { name: 'Black pepper', quantity: 'to taste' },
    ],
    steps: [
      'Cut the guanciale into strips and crisp it up in a pan over low heat.',
      'Whisk the yolks and the egg with the pecorino and plenty of pepper.',
      'Boil the spaghetti in salted water and drain al dente, keeping a ladleful of cooking water.',
      'Add the pasta to the guanciale, turn off the heat and fold in the egg mixture, with a little cooking water.',
      'Serve at once with more pecorino and pepper.',
    ],
  },
  'risotto-ai-funghi': {
    title: 'Mushroom risotto',
    description: 'A creamy risotto with porcini mushrooms and a touch of parsley, perfect in autumn.',
    ingredients: [
      { name: 'Carnaroli rice', quantity: '320 g' },
      { name: 'Porcini mushrooms', quantity: '300 g' },
      { name: 'Hot vegetable stock', quantity: '1 litre' },
      { name: 'Onion', quantity: '1 small' },
      { name: 'Dry white wine', quantity: '1 glass' },
      { name: 'Butter', quantity: '40 g' },
      { name: 'Parmigiano reggiano', quantity: '50 g' },
    ],
    steps: [
      'Clean the mushrooms and slice them, then sauté them in a pan with a drizzle of oil and set aside.',
      'Sweat the chopped onion, add the rice and toast it for two minutes.',
      'Deglaze with the white wine and let it evaporate.',
      'Cook the rice adding the stock one ladleful at a time for about 16 minutes.',
      'Halfway through cooking add the mushrooms, then finish off the heat with butter and parmigiano.',
    ],
  },
  'lasagne-alla-bolognese': {
    title: 'Lasagne alla bolognese',
    description: 'Layers of pasta, ragù, béchamel and parmigiano, for Sunday lunch.',
    ingredients: [
      { name: 'Lasagne sheets', quantity: '300 g' },
      { name: 'Mixed minced beef and pork', quantity: '400 g' },
      { name: 'Tomato passata', quantity: '500 g' },
      { name: 'Celery, carrot and onion', quantity: '1 soffritto' },
      { name: 'Milk', quantity: '750 ml' },
      { name: 'Butter and flour', quantity: '60 g each' },
      { name: 'Parmigiano reggiano', quantity: '100 g' },
    ],
    steps: [
      'Make the ragù by sweating the vegetables, browning the meat and adding the passata, then simmer gently for at least an hour.',
      'Make the béchamel by melting the butter, adding the flour and then the hot milk, stirring constantly.',
      'Blanch the lasagne sheets for a minute if they are not ready to use.',
      'Assemble the dish alternating pasta, ragù, béchamel and parmigiano, finishing with béchamel and cheese.',
      'Bake at 180 degrees for 35 minutes and let it rest before serving.',
    ],
  },
  'penne-all-arrabbiata': {
    title: "Penne all'arrabbiata",
    description: 'A quick sauce of tomato, garlic and chilli for those who love bold flavours.',
    ingredients: [
      { name: 'Rigatoni penne', quantity: '400 g' },
      { name: 'Peeled tomatoes', quantity: '400 g' },
      { name: 'Garlic', quantity: '2 cloves' },
      { name: 'Chilli pepper', quantity: '1' },
      { name: 'Parsley', quantity: '1 bunch' },
      { name: 'Extra virgin olive oil', quantity: '4 tablespoons' },
    ],
    steps: [
      'Warm the oil with the garlic and the broken chilli for a couple of minutes.',
      'Add the crushed peeled tomatoes and cook the sauce for 15 minutes.',
      'Boil the penne al dente and toss them in the sauce for a minute.',
      'Finish with chopped parsley and serve.',
    ],
  },
  'pollo-alla-cacciatora': {
    title: 'Chicken cacciatore',
    description: 'Chicken stewed with tomato, olives and rosemary, great with a slice of bread.',
    ingredients: [
      { name: 'Chicken, cut in pieces', quantity: '1.2 kg' },
      { name: 'Peeled tomatoes', quantity: '400 g' },
      { name: 'Black olives', quantity: '80 g' },
      { name: 'Red wine', quantity: '1 glass' },
      { name: 'Onion', quantity: '1' },
      { name: 'Rosemary', quantity: '2 sprigs' },
    ],
    steps: [
      'Brown the chicken pieces in a casserole with a little oil until golden.',
      'Add the sliced onion and the rosemary, then deglaze with the red wine.',
      'Add the peeled tomatoes and the olives, cover and simmer over low heat for 40 minutes.',
      'Adjust the salt and serve hot with the sauce.',
    ],
  },
  'saltimbocca-alla-romana': {
    title: 'Saltimbocca alla romana',
    description: 'Veal escalopes with prosciutto and sage, pan-fried with white wine.',
    ingredients: [
      { name: 'Veal escalopes', quantity: '8' },
      { name: 'Prosciutto crudo', quantity: '8 slices' },
      { name: 'Sage', quantity: '8 leaves' },
      { name: 'Butter', quantity: '40 g' },
      { name: 'White wine', quantity: '1/2 glass' },
      { name: 'Flour', quantity: 'to taste' },
    ],
    steps: [
      'Pound the escalopes, top each one with a slice of prosciutto and a sage leaf and secure with a toothpick.',
      'Dust only the meat side lightly with flour.',
      'Cook in hot butter a couple of minutes per side, starting with the prosciutto side.',
      'Deglaze with the wine, let the pan juices reduce and serve with the sauce.',
    ],
  },
  'frittata-di-zucchine': {
    title: 'Zucchini frittata',
    description: 'A soft frittata with zucchini and parmigiano, good hot or cold.',
    ingredients: [
      { name: 'Eggs', quantity: '6' },
      { name: 'Zucchini', quantity: '3 medium' },
      { name: 'Parmigiano reggiano', quantity: '40 g' },
      { name: 'Extra virgin olive oil', quantity: '2 tablespoons' },
      { name: 'Salt and pepper', quantity: 'to taste' },
    ],
    steps: [
      'Slice the zucchini and sauté them in the pan with the oil until softened.',
      'Whisk the eggs with parmigiano, salt and pepper and fold in the zucchini.',
      'Cook over medium-low heat with the lid on for about 8 minutes.',
      'Flip the frittata with the help of a plate and cook two more minutes on the other side.',
    ],
  },
  tiramisu: {
    title: 'Tiramisù',
    description: 'The most beloved spoon dessert: coffee-soaked ladyfingers and mascarpone cream.',
    ingredients: [
      { name: 'Ladyfingers', quantity: '300 g' },
      { name: 'Mascarpone', quantity: '500 g' },
      { name: 'Fresh eggs', quantity: '4' },
      { name: 'Sugar', quantity: '100 g' },
      { name: 'Cold espresso coffee', quantity: '300 ml' },
      { name: 'Unsweetened cocoa powder', quantity: 'to taste' },
    ],
    steps: [
      'Whisk the yolks with the sugar until pale and creamy, then fold in the mascarpone.',
      'Whip the egg whites to stiff peaks and gently fold them into the cream.',
      'Quickly dip the ladyfingers in the coffee and lay them in a layer in the dish.',
      'Cover with half of the cream, repeat with a second layer and dust with cocoa.',
      'Refrigerate for at least 4 hours before serving.',
    ],
  },
  'panna-cotta': {
    title: 'Berry panna cotta',
    description: 'A delicate, silky dessert served with a berry sauce.',
    ingredients: [
      { name: 'Fresh cream', quantity: '500 ml' },
      { name: 'Sugar', quantity: '70 g' },
      { name: 'Gelatine sheets', quantity: '8 g' },
      { name: 'Vanilla', quantity: '1 pod' },
      { name: 'Mixed berries', quantity: '200 g' },
    ],
    steps: [
      'Soak the gelatine in cold water for ten minutes.',
      'Warm the cream with the sugar and the vanilla without letting it boil.',
      'Off the heat, dissolve the squeezed gelatine in the cream.',
      'Pour into moulds and let it set in the fridge for 4 hours.',
      'Serve with the berries cooked for a few minutes with a spoonful of sugar.',
    ],
  },
  'crostata-di-marmellata': {
    title: 'Jam crostata',
    description: 'Crumbly shortcrust and jam of your choice: the breakfast cake par excellence.',
    ingredients: [
      { name: 'Type 00 flour', quantity: '300 g' },
      { name: 'Cold butter', quantity: '150 g' },
      { name: 'Sugar', quantity: '120 g' },
      { name: 'Eggs', quantity: '2' },
      { name: 'Apricot jam', quantity: '350 g' },
      { name: 'Lemon zest', quantity: '1' },
    ],
    steps: [
      'Quickly knead the flour, butter in pieces, sugar, eggs and lemon zest into a ball of dough.',
      'Wrap the shortcrust and let it rest in the fridge for 30 minutes.',
      'Roll out two thirds of the pastry and line a tart tin, then spread the jam.',
      'With the remaining pastry make strips and lay them in a lattice over the jam.',
      'Bake at 180 degrees for 35 minutes and let it cool before removing from the tin.',
    ],
  },
};
