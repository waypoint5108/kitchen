
import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="space-y-12">
      <section>
        <h3 className="text-lg font-bold uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-2 mb-4">Search</h3>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Find a recipe..." 
            className="w-full border border-gray-200 py-2 px-4 focus:outline-none focus:border-amber-700 text-sm"
          />
          <button className="absolute right-3 top-2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-2 mb-4">About Me</h3>
        <div className="flex flex-col items-center text-center">
          <img 
            src="https://picsum.photos/seed/author/300/300" 
            alt="Author" 
            className="rounded-full w-32 h-32 mb-4 object-cover"
          />
          <p className="text-sm text-gray-600 leading-relaxed italic">
            "Hi, I'm Elena. I believe the best memories are made around a table filled with good food and even better company. Welcome to my kitchen!"
          </p>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold uppercase tracking-widest text-gray-800 border-b border-gray-100 pb-2 mb-4">Let's Connect</h3>
        <div className="flex justify-center space-x-4">
          {['Instagram', 'Pinterest', 'Facebook', 'Twitter'].map(social => (
            <a key={social} href="#" className="text-gray-400 hover:text-amber-800 transition-colors">
              <span className="sr-only">{social}</span>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-amber-50 p-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-amber-900 mb-2">Weekly Newsletter</h3>
        <p className="text-xs text-amber-800 mb-4 leading-relaxed">
          Get my best seasonal recipes delivered straight to your inbox every Sunday morning.
        </p>
        <input 
          type="email" 
          placeholder="Your email address" 
          className="w-full border border-amber-200 py-2 px-4 mb-2 text-xs focus:outline-none"
        />
        <button className="w-full bg-amber-800 text-white text-xs font-bold py-2 uppercase tracking-widest hover:bg-amber-900 transition-colors">
          Subscribe
        </button>
      </section>
    </aside>
  );
};

export default Sidebar;
