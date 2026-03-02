
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Home from './pages/Home';
import RecipePost from './pages/RecipePost';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow container mx-auto px-4 mt-8 md:mt-12">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/recipe/:slug" element={<RecipePost />} />
              </Routes>
            </div>
            
            <div className="lg:w-80 flex-shrink-0 no-print">
              <Sidebar />
            </div>
          </div>
        </main>

        <footer className="bg-white border-t border-gray-100 py-20 mt-20 no-print">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center text-center space-y-8">
              <h2 className="text-3xl serif">Stay in touch with Heirloom Kitchen</h2>
              <p className="text-gray-500 max-w-md mx-auto leading-relaxed">
                I'll send you seasonal recipes, kitchen tips, and some behind-the-scenes stories from my life in the kitchen.
              </p>
              <div className="w-full max-w-md flex flex-col md:flex-row gap-0">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="flex-grow border border-gray-200 py-4 px-6 focus:outline-none focus:border-amber-800 text-sm"
                />
                <button className="bg-amber-800 text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-amber-900 transition-colors mt-4 md:mt-0">
                  Subscribe
                </button>
              </div>
              
              <div className="pt-12 flex flex-col items-center">
                <div className="text-2xl font-bold serif mb-6">Heirloom Kitchen</div>
                <ul className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">
                  <li><a href="#" className="hover:text-amber-800">Home</a></li>
                  <li><a href="#" className="hover:text-amber-800">Recipes</a></li>
                  <li><a href="#" className="hover:text-amber-800">About Me</a></li>
                  <li><a href="#" className="hover:text-amber-800">Contact</a></li>
                  <li><a href="#" className="hover:text-amber-800">Privacy Policy</a></li>
                </ul>
                <p className="text-[10px] text-gray-300 uppercase tracking-widest">© 2024 Heirloom Kitchen. All Rights Reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
