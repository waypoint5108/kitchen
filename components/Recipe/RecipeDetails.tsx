
import React from 'react';
import { Recipe } from '../../types';

interface RecipeDetailsProps {
  recipe: Recipe;
  printRef: React.RefObject<HTMLDivElement>;
}

const RecipeDetails: React.FC<RecipeDetailsProps> = ({ recipe, printRef }) => {
  return (
    <div ref={printRef} className="bg-gray-50 p-6 md:p-12 border border-gray-100 mt-12 scroll-mt-24" id="recipe-card">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-6 mb-8">
        <div>
          <h2 className="text-3xl serif mb-2">{recipe.title}</h2>
          <div className="flex items-center space-x-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <span>Prep: {recipe.prepTime}</span>
            <span>Cook: {recipe.cookTime}</span>
            <span>Servings: {recipe.servings}</span>
          </div>
        </div>
        <div className="mt-4 md:mt-0 no-print">
          <button 
            onClick={() => window.print()}
            className="flex items-center space-x-2 border border-amber-800 text-amber-800 px-4 py-2 hover:bg-amber-800 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print Recipe</span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-1">
          <h3 className="text-lg font-bold uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">Ingredients</h3>
          <ul className="space-y-3">
            {recipe.ingredients.map((ing, idx) => (
              <li key={idx} className="flex items-start text-sm text-gray-700">
                <span className="font-bold mr-2 text-amber-800">{ing.amount}</span>
                <span>{ing.item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-lg font-bold uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">Instructions</h3>
          <ol className="space-y-8">
            {recipe.instructions.map((step) => (
              <li key={step.number} className="relative pl-10">
                <span className="absolute left-0 top-0 flex items-center justify-center w-7 h-7 bg-amber-800 text-white rounded-full text-xs font-bold">
                  {step.number}
                </span>
                <p className="text-gray-700 leading-relaxed text-sm pt-0.5">
                  {step.instruction}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      
      <div className="mt-12 pt-8 border-t border-gray-200 text-center">
        <p className="text-xs text-gray-400 italic">Recipe by Elena @ Heirloom Kitchen. Please do not republish without credit.</p>
      </div>
    </div>
  );
};

export default RecipeDetails;
