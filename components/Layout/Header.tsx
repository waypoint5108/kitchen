
import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm py-2' : 'bg-white py-6'}`}>
      <div className="container mx-auto px-4 flex flex-col items-center">
        <Link to="/" className="text-3xl md:text-4xl font-bold serif mb-4 hover:opacity-80 transition-opacity">
          Heirloom Kitchen
        </Link>
        <nav className="border-t border-b border-gray-100 w-full flex justify-center py-3">
          <ul className="flex space-x-8 text-xs font-semibold uppercase tracking-widest text-gray-500">
            <li><Link to="/" className="hover:text-amber-800 transition-colors">Home</Link></li>
            <li><Link to="/" className="hover:text-amber-800 transition-colors">Breakfast</Link></li>
            <li><Link to="/" className="hover:text-amber-800 transition-colors">Breads</Link></li>
            <li><Link to="/" className="hover:text-amber-800 transition-colors">Desserts</Link></li>
            <li><Link to="/" className="hover:text-amber-800 transition-colors">About</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
