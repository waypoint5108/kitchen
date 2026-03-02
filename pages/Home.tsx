
import React from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/Recipe/RecipeCard';
import { recipes } from '../data/recipes';

const Home: React.FC = () => {
  const featured = recipes.find(r => r.featured) || recipes[0];
  const others = recipes.filter(r => r.id !== featured.id);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative group overflow-hidden">
        <Link to={`/recipe/${featured.slug}`} className="block">
          <div className="grid md:grid-cols-2 gap-0 items-center bg-gray-50 overflow-hidden">
            <div className="order-2 md:order-1 p-8 md:p-16 flex flex-col justify-center text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-800 mb-4 block">Latest Recipe</span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl serif mb-6 leading-tight text-gray-900 group-hover:text-amber-800 transition-colors">
                {featured.title}
              </h1>
              <p className="text-gray-600 mb-8 line-clamp-3 leading-relaxed">
                {featured.description}
              </p>
              <div className="inline-block text-xs font-bold uppercase tracking-widest border-b-2 border-amber-800 pb-1">
                View Recipe
              </div>
            </div>
            <div className="order-1 md:order-2 aspect-[4/3] md:aspect-auto h-full overflow-hidden">
              <img 
                src={featured.image} 
                alt={featured.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </Link>
      </section>

      {/* Recent Posts Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold uppercase tracking-widest text-gray-800 border-l-4 border-amber-800 pl-4">Recent Recipes</h2>
          <Link to="/" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-amber-800">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {recipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Categories Banner */}
      <section className="py-12 border-y border-gray-100">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {['Breakfast', 'Breads', 'Desserts', 'Main', 'Snacks'].map(cat => (
            <Link 
              key={cat} 
              to="/" 
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-3 group-hover:bg-amber-50 transition-colors">
                 <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500 group-hover:text-amber-800">{cat}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
