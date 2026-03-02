
import React from 'react';
import { getIngredientSubstitution } from '../../services/geminiService';

interface AiAssistantProps {
  recipeTitle: string;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ recipeTitle }) => {
  const [ingredient, setIngredient] = React.useState('');
  const [answer, setAnswer] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingredient.trim()) return;

    setLoading(true);
    const result = await getIngredientSubstitution(ingredient, recipeTitle);
    setAnswer(result || "No answer available.");
    setLoading(false);
  };

  return (
    <div className="bg-amber-50/50 border border-amber-100 p-6 rounded-lg my-8">
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-8 h-8 bg-amber-800 rounded-full flex items-center justify-center text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-amber-900">AI Kitchen Assistant</h3>
      </div>
      <p className="text-xs text-amber-800 mb-4">Missing an ingredient? Ask me for a substitute!</p>
      
      <form onSubmit={handleAsk} className="flex space-x-2">
        <input 
          type="text"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          placeholder="e.g., Yeast, Butter, Eggs..."
          className="flex-grow border border-amber-200 py-2 px-3 text-xs focus:outline-none focus:border-amber-500 bg-white"
        />
        <button 
          disabled={loading}
          className="bg-amber-800 text-white px-4 py-2 text-xs font-bold uppercase tracking-widest disabled:opacity-50"
        >
          {loading ? 'Asking...' : 'Ask'}
        </button>
      </form>

      {answer && (
        <div className="mt-4 p-3 bg-white border border-amber-100 text-xs text-amber-900 leading-relaxed animate-in fade-in slide-in-from-top-1">
          <strong>Substitution:</strong> {answer}
        </div>
      )}
    </div>
  );
};

export default AiAssistant;
