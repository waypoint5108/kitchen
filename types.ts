
export interface Ingredient {
  item: string;
  amount: string;
}

export interface Step {
  number: number;
  instruction: string;
}

export interface Comment {
  id: string;
  author: string;
  date: string;
  text: string;
  rating: number;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: 'Breakfast' | 'Breads' | 'Desserts' | 'Main' | 'Snacks';
  prepTime: string;
  cookTime: string;
  servings: number;
  image: string;
  ingredients: Ingredient[];
  instructions: Step[];
  rating: number;
  reviewsCount: number;
  comments: Comment[];
  featured?: boolean;
}
