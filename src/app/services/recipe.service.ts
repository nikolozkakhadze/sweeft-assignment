import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Recipe, CreateRecipeRequest, UpdateRecipeRequest } from '../models/recipe.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private readonly baseUrl = environment.API_URL;
  
  private readonly recipesSignal = signal<Recipe[]>([]);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorSignal = signal<string | null>(null);
  private readonly searchQuerySignal = signal<string>('');
  private readonly showFavoritesOnlySignal = signal<boolean>(false);

  public recipes = this.recipesSignal.asReadonly();
  public loading = this.loadingSignal.asReadonly();
  public error = this.errorSignal.asReadonly();
  public searchQuery = this.searchQuerySignal.asReadonly();
  public showFavoritesOnly = this.showFavoritesOnlySignal.asReadonly();

  public filteredRecipes = computed(() => {
    let recipes = this.recipesSignal();
    
    if (this.showFavoritesOnlySignal()) {
      recipes = recipes.filter(recipe => recipe.isFavorite);
    }
    
    const query = this.searchQuerySignal().toLowerCase();
    if (query) {
      recipes = recipes.filter(recipe => 
        recipe.title.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(query)
        )
      );
    }
    
    return recipes;
  });

  constructor(private readonly http: HttpClient) {
  }

  loadRecipes(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    this.http.get<Recipe[]>(this.baseUrl).subscribe({
      next: (recipes) => {
        this.recipesSignal.set(recipes);
        this.loadingSignal.set(false);
      },
      error: (error) => {
        this.errorSignal.set('Failed to load recipes');
        this.loadingSignal.set(false);
        console.error('Error loading recipes:', error);
      }
    });
  }

  getRecipeById(id: number): Observable<Recipe> {
    return this.http.get<Recipe>(`${this.baseUrl}/${id}`);
  }

  addRecipe(recipeData: CreateRecipeRequest): Observable<Recipe> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    const newRecipe = {
      ...recipeData,
      id: Date.now().toString(), 
      isFavorite: false,
      createdAt: new Date().toISOString()
    };

    return this.http.post<Recipe>(this.baseUrl, newRecipe).pipe(
      tap((recipe) => {
        this.recipesSignal.update(recipes => [...recipes, recipe]);
        this.loadingSignal.set(false);
      })
    );
  }

  updateRecipe(id: number, recipeData: UpdateRecipeRequest): Observable<Recipe> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    return this.http.put<Recipe>(`${this.baseUrl}/${id}`, recipeData).pipe(
      tap((updatedRecipe) => {
        this.recipesSignal.update(recipes => 
          recipes.map(recipe => 
            recipe.id === id ? updatedRecipe : recipe
          )
        );
        this.loadingSignal.set(false);
      })
    );
  }

  deleteRecipe(id: number): Observable<void> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => {
        this.recipesSignal.update(recipes => 
          recipes.filter(recipe => recipe.id !== id)
        );
        this.loadingSignal.set(false);
      })
    );
  }

  toggleFavorite(id: number): Observable<Recipe> {
    const recipe = this.recipesSignal().find(r => r.id === id);
    if (!recipe) {
      throw new Error('Recipe not found');
    }

    const updatedRecipe = { ...recipe, isFavorite: !recipe.isFavorite };
    return this.updateRecipe(id, updatedRecipe);
  }

  setSearchQuery(query: string): void {
    this.searchQuerySignal.set(query);
  }

  toggleFavoritesFilter(): void {
    this.showFavoritesOnlySignal.update(current => !current);
  }

  clearSearch(): void {
    this.searchQuerySignal.set('');
  }
}
