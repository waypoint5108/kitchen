
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { recipes } from '../data/recipes';
import RecipeDetails from '../components/Recipe/RecipeDetails';
import AiAssistant from '../components/Recipe/AiAssistant';

const RecipePost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const recipe = recipes.find(r => r.slug === slug);
  const printRef = React.useRef<HTMLDivElement>(null);

  if (!recipe) {
    return <div className="p-12 text-center">Recipe not found. <Link to="/" className="text-amber-800">Go back home</Link></div>;
  }

  const scrollToRecipe = () => {
    document.getElementById('recipe-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <article className="pb-16 max-w-4xl mx-auto">
      {/* Meta */}
      <nav className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-6 no-print">
        <Link to="/" className="hover:text-amber-800">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-300">{recipe.category}</span>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{recipe.title}</span>
      </nav>

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl serif mb-6 leading-tight">{recipe.title}</h1>
        <div className="flex items-center justify-center space-x-6 text-xs font-semibold uppercase tracking-widest text-gray-500 mb-8">
          <span>By Elena</span>
          <span>{recipe.rating} ★ ({recipe.reviewsCount} Reviews)</span>
          <span className="no-print">Jump to Recipe</span>
        </div>
        
        <div className="flex justify-center space-x-4 mb-10 no-print">
          <button 
            onClick={scrollToRecipe}
            className="bg-amber-800 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors shadow-sm"
          >
            Jump to Recipe
          </button>
          <button 
            onClick={() => window.print()}
            className="border border-gray-200 px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors"
          >
            Print Recipe
          </button>
        </div>
      </div>

      <div className="aspect-video mb-12 overflow-hidden shadow-lg">
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
      </div>

      <div className="prose prose-stone max-w-none text-gray-600 leading-relaxed space-y-6 mb-12">
        <p className="text-lg italic serif text-gray-500 leading-relaxed border-l-4 border-amber-100 pl-6 py-2">
          {recipe.description}
        </p>
        <p>
          I've spent years perfecting this recipe. The key is in the temperature of your ingredients. If you follow these simple steps, you'll have a result that rivals any professional kitchen. Whether you're serving it for a special holiday or just a cozy weekend brunch, it's always a hit.
        </p>
        <p>
          Don't be intimidated by the process! I've broken it down into easy, manageable stages that anyone can follow. The aroma that will fill your home is worth the effort alone.
        </p>
      </div>

      {/* AI Kitchen Assistant */}
      <div className="no-print">
        <AiAssistant recipeTitle={recipe.title} />
      </div>

      {/* Recipe Details Section */}
      <RecipeDetails recipe={recipe} printRef={printRef} />

      {/* Rating & Comments Section */}
      <section className="mt-16 no-print">
        <h2 className="text-2xl font-bold uppercase tracking-widest text-gray-800 mb-8 border-b border-gray-100 pb-4">Reviews & Comments</h2>
        
        <div className="bg-gray-50 p-8 text-center mb-12">
          <h3 className="text-lg font-bold uppercase tracking-widest mb-4">Rate this Recipe</h3>
          <div className="flex justify-center space-x-2 mb-4">
            {[1, 2, 3, 4, 5].map(star => (
              <button key={star} className="text-gray-300 hover:text-amber-500 transition-colors">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 italic">Click the stars to leave your rating!</p>
        </div>

        <div className="space-y-8">
          {recipe.comments.length > 0 ? (
            recipe.comments.map(comment => (
              <div key={comment.id} className="border-b border-gray-100 pb-8 last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-sm text-gray-800 uppercase tracking-widest">{comment.author}</h4>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{comment.date}</span>
                </div>
                <div className="flex text-amber-500 mb-2">
                  {[...Array(comment.rating)].map((_, i) => (
                    <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{comment.text}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 italic py-12">No reviews yet. Be the first to share your experience!</p>
          )}
        </div>

        <div className="mt-12 bg-gray-50 p-8">
          <h3 className="text-lg font-bold uppercase tracking-widest mb-6">Leave a Comment</h3>
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Name" className="w-full border border-gray-200 py-3 px-4 focus:outline-none focus:border-amber-800 text-sm" />
              <input type="email" placeholder="Email" className="w-full border border-gray-200 py-3 px-4 focus:outline-none focus:border-amber-800 text-sm" />
            </div>
            <textarea placeholder="Your message..." rows={4} className="w-full border border-gray-200 py-3 px-4 focus:outline-none focus:border-amber-800 text-sm" />
            <button className="bg-amber-800 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-amber-900 transition-colors">Post Comment</button>
          </form>
        </div>
      </section>
    </article>
  );
};

export default RecipePost;
