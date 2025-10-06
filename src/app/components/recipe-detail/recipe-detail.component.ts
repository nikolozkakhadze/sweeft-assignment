import { Component, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './recipe-detail.component.html',
  styleUrl: './recipe-detail.component.scss'
})
export class RecipeDetailComponent {
  private readonly recipeIdSignal = signal<number | null>(null);
  private readonly recipeSignal = signal<Recipe | null>(null);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorSignal = signal<string | null>(null);

  public recipe = this.recipeSignal.asReadonly();
  public loading = this.loadingSignal.asReadonly();
  public error = this.errorSignal.asReadonly();

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly recipeService: RecipeService
  ) {
    effect(() => {
      const id = this.recipeIdSignal();
      if (id) {
        this.loadRecipe(id);
      }
    });

    this.route.params.subscribe(params => {
      const id = parseInt(params['id'], 10);
      if (isNaN(id)) {
        this.errorSignal.set('Invalid recipe ID');
        return;
      }
      this.recipeIdSignal.set(id);
    });
  }

  private loadRecipe(id: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    this.recipeService.getRecipeById(id).subscribe({
      next: (recipe) => {
        this.recipeSignal.set(recipe);
        this.loadingSignal.set(false);
      },
      error: (error) => {
        this.errorSignal.set('Recipe not found');
        this.loadingSignal.set(false);
        console.error('Error loading recipe:', error);
      }
    });
  }

  toggleFavorite(): void {
    const recipe = this.recipeSignal();
    if (!recipe) return;

    this.recipeService.toggleFavorite(recipe.id).subscribe({
      next: (updatedRecipe) => {
        this.recipeSignal.set(updatedRecipe);
      },
      error: (error) => {
        console.error('Error toggling favorite:', error);
      }
    });
  }

  deleteRecipe(): void {
    const recipe = this.recipeSignal();
    if (!recipe) return;

    if (confirm(`Are you sure you want to delete "${recipe.title}"?`)) {
      this.recipeService.deleteRecipe(recipe.id).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (error) => {
          console.error('Error deleting recipe:', error);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
