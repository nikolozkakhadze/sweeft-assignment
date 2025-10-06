import { Component, signal, effect, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-list',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.scss'
})
export class RecipeListComponent implements OnInit{
  private readonly searchInputSignal = signal<string>('');

  constructor(public recipeService: RecipeService) {
    effect(() => {
      this.recipeService.setSearchQuery(this.searchInputSignal());
    });
  }

  ngOnInit() {
    this.recipeService.loadRecipes();
  }

  get recipes() {
    return this.recipeService.filteredRecipes;
  }

  get loading() {
    return this.recipeService.loading;
  }

  get error() {
    return this.recipeService.error;
  }

  get searchQuery() {
    return this.recipeService.searchQuery;
  }

  get showFavoritesOnly() {
    return this.recipeService.showFavoritesOnly;
  }

  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchInputSignal.set(target.value);
  }

  toggleFavoritesFilter(): void {
    this.recipeService.toggleFavoritesFilter();
  }

  clearSearch(): void {
    this.searchInputSignal.set('');
  }

  toggleFavorite(recipe: Recipe): void {
    this.recipeService.toggleFavorite(recipe.id).subscribe({
      error: (error) => {
        console.error('Error toggling favorite:', error);
      }
    });
  }

  deleteRecipe(id: number): void {
    if (confirm('Are you sure you want to delete this recipe?')) {
      this.recipeService.deleteRecipe(id).subscribe({
        error: (error) => {
          console.error('Error deleting recipe:', error);
        }
      });
    }
  }
}
