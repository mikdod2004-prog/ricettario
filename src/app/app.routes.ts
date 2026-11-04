import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Favorites } from './pages/favorites/favorites';
import { NotFound } from './pages/not-found/not-found';
import { RecipeDetail } from './pages/recipe-detail/recipe-detail';
import { RecipeForm } from './pages/recipe-form/recipe-form';
import { RecipeList } from './pages/recipe-list/recipe-list';

/** Il title di ogni rotta è una chiave di traduzione, risolta da TranslatedTitleStrategy. */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'ricette' },
  { path: 'ricette', component: RecipeList, title: 'title.recipes' },
  { path: 'ricette/:id', component: RecipeDetail, title: 'title.detail' },
  { path: 'preferiti', component: Favorites, title: 'title.favorites' },
  { path: 'aggiungi', component: RecipeForm, title: 'title.addRecipe' },
  { path: 'chi-siamo', component: About, title: 'title.about' },
  { path: '**', component: NotFound, title: 'title.notFound' },
];

