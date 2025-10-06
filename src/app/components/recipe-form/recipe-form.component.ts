import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { RecipeService } from '../../services/recipe.service';
import { Recipe, UpdateRecipeRequest } from '../../models/recipe.model';

@Component({
  selector: 'app-recipe-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './recipe-form.component.html',
  styleUrl: './recipe-form.component.scss'
})
export class RecipeFormComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  private readonly isEditModeSignal = signal<boolean>(false);
  private readonly recipeIdSignal = signal<number | null>(null);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly imagePreviewSignal = signal<string | null>(null);


  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly recipeService: RecipeService
  ) {
    this.initializeForm();
  }

  recipeId = this.route.snapshot.paramMap.get('id');

  recipeForm!: FormGroup;

  get isEditMode() {
    return this.isEditModeSignal.asReadonly();
  }

  get loading() {
    return this.loadingSignal.asReadonly();
  }

  get imagePreview() {
    return this.imagePreviewSignal.asReadonly();
  }

  get ingredients() {
    return this.recipeForm.get('ingredients') as FormArray;
  }

  get instructions() {
    return this.recipeForm.get('instructions') as FormArray;
  }

 

  ngOnInit(): void {
      if (this.recipeId) {
        this.isEditModeSignal.set(true);
        this.recipeIdSignal.set(parseInt(this.recipeId, 10));
        this.loadRecipeForEdit(parseInt(this.recipeId, 10));
      }
  }

  private initializeForm(): void {
    this.recipeForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      imageUrl: ['', [Validators.required]],
      ingredients: this.fb.array([
        this.fb.control('', Validators.required)
      ]),
      instructions: this.fb.array([
        this.fb.control('', Validators.required)
      ])
    });
  }

  private loadRecipeForEdit(id: number): void {
    this.loadingSignal.set(true);
    
    this.recipeService.getRecipeById(id).subscribe({
      next: (recipe) => {
        this.populateForm(recipe);
        this.loadingSignal.set(false);
      },
      error: (error) => {
        console.error('Error loading recipe for edit:', error);
        this.loadingSignal.set(false);
        this.router.navigate(['/']);
      }
    });
  }

  private populateForm(recipe: Recipe): void {
  
    if (this.instructions.length !== 0) {
      this.instructions.removeAt(0);
    }
    if(this.ingredients.length !==0){
      this.ingredients.removeAt(0)
    }
 

    this.recipeForm.patchValue({
      title: recipe.title,
      description: recipe.description,
      imageUrl: recipe.imageUrl
    });

    recipe.ingredients.forEach(ingredient => {
      this.ingredients.push(this.fb.control(ingredient, Validators.required));
    });

    recipe.instructions.forEach(instruction => {
      this.instructions.push(this.fb.control(instruction, Validators.required));
    });

    this.imagePreviewSignal.set(recipe.imageUrl);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      this.recipeForm.get('imageUrl')?.setValue(result);
      this.imagePreviewSignal.set(result);
      this.recipeForm.get('imageUrl')?.markAsTouched();
      this.recipeForm.get('imageUrl')?.updateValueAndValidity();
    };
    reader.readAsDataURL(file);
  }

  onImageUrlChange(): void {
    const imageUrl = this.recipeForm.get('imageUrl')?.value;
    if (imageUrl) {
      this.imagePreviewSignal.set(imageUrl);
    }
  }

  addIngredient(): void {
    this.ingredients.push(this.fb.control('', Validators.required));
  }

  removeIngredient(index: number): void {
    if (this.ingredients.length > 1) {
      this.ingredients.removeAt(index);
    }
  }

  addInstruction(): void {
    this.instructions.push(this.fb.control('', Validators.required));
  }

  removeInstruction(index: number): void {
    if (this.instructions.length > 1) {
      this.instructions.removeAt(index);
    }
  }

  onSubmit(): void {
    if (this.recipeForm.valid) {
      this.loadingSignal.set(true);
      
      const formValue = this.recipeForm.value;
      const recipeData = {
        title: formValue.title,
        description: formValue.description,
        imageUrl: formValue.imageUrl,
        ingredients: formValue.ingredients.filter((ingredient: string) => ingredient.trim() !== ''),
        instructions: formValue.instructions.filter((instruction: string) => instruction.trim() !== '')
      };

      if (this.isEditModeSignal()) {
        const id = this.recipeIdSignal()!;
        const updateData: UpdateRecipeRequest = {
          ...recipeData,
          isFavorite: false 
        };
        
        this.recipeService.updateRecipe(id, updateData).subscribe({
          next: () => {
            this.router.navigate(['/recipe', id]);
          },
          error: (error) => {
            console.error('Error updating recipe:', error);
            this.loadingSignal.set(false);
          }
        });
      } else {
        this.recipeService.addRecipe(recipeData).subscribe({
          next: (recipe) => {
            this.router.navigate(['/recipe', recipe.id]);
          },
          error: (error) => {
            console.error('Error creating recipe:', error);
            this.loadingSignal.set(false);
          }
        });
      }
    } else {
      this.recipeForm.markAllAsTouched();
    }
  }

  onCancel(): void {
    if (this.isEditModeSignal()) {
      const id = this.recipeIdSignal()!;
      this.router.navigate(['/recipe', id]);
    } else {
      this.router.navigate(['/']);
    }
  }

  hasError(fieldName: string, errorType: string): boolean {
    const field = this.recipeForm.get(fieldName);
    return !!(field && field.hasError(errorType) && field.touched);
  }

  hasArrayError(arrayName: string, index: number, errorType: string): boolean {
    const array = this.recipeForm.get(arrayName) as FormArray;
    const field = array.at(index);
    return !!(field && field.hasError(errorType) && field.touched);
  }
}
