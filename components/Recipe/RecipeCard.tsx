
import React from 'react';
import { Link } from 'react-router-dom';
import { Recipe } from '../../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="group">
      <Link to={`/recipe/${recipe.slug}`} className="block overflow-hidden mb-4">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img 
            src={recipe.image} 
            alt={recipe.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-gray-700">
              {recipe.category}
            </span>
          </div>
        </div>
      </Link>
      <div className="text-center">
        <div className="flex justify-center items-center space-x-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <svg 
              key={i} 
              className={`w-3 h-3 ${i < Math.floor(recipe.rating) ? 'text-amber-500 fill-current' : 'text-gray-200 fill-current'}`} 
              viewBox="0 0 24 24"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          ))}
          <span className="text-[10px] text-gray-400 font-medium">({recipe.reviewsCount})</span>
        </div>
        <Link to={`/recipe/${recipe.slug}`}>
          <h3 className="text-xl serif text-gray-900 hover:text-amber-800 transition-colors leading-tight">
            {recipe.title}
          </h3>
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
