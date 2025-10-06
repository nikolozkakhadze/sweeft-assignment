export interface Recipe {
  id: number;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  imageUrl: string;
  isFavorite: boolean;
  createdAt: string;
}

export interface CreateRecipeRequest {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  imageUrl: string;
}

export interface UpdateRecipeRequest {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  imageUrl: string;
  isFavorite: boolean;
}
