import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/recipe-list/recipe-list.component').then(m => m.RecipeListComponent)
  },
  {
    path: 'recipe/:id',
    loadComponent: () => import('./components/recipe-detail/recipe-detail.component').then(m => m.RecipeDetailComponent)
  },
  {
    path: 'add-recipe',
    loadComponent: () => import('./components/recipe-form/recipe-form.component').then(m => m.RecipeFormComponent)
  },
  {
    path: 'edit-recipe/:id',
    loadComponent: () => import('./components/recipe-form/recipe-form.component').then(m => m.RecipeFormComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found.component').then(m => m.NotFoundComponent)
  }
];
