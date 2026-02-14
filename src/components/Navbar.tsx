import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              P
            </div>
            <span>ParkViz</span>
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-secondary transition">Accueil</Link>
            <Link to="/about" className="hover:text-secondary transition">À propos</Link>
            <Link to="/parking-search" className="hover:text-secondary transition">Rechercher</Link>
            <Link to="/contact" className="hover:text-secondary transition">Contact</Link>
          </div>

          <div className="hidden md:flex space-x-4">
            <Link to="/login" className="px-4 py-2 rounded hover:bg-blue-700 transition">
              Connexion
            </Link>
            <Link to="/signup" className="px-4 py-2 bg-secondary rounded hover:bg-orange-600 transition">
              S'inscrire
            </Link>
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block px-4 py-2 hover:bg-blue-700 rounded">Accueil</Link>
            <Link to="/about" className="block px-4 py-2 hover:bg-blue-700 rounded">À propos</Link>
            <Link to="/parking-search" className="block px-4 py-2 hover:bg-blue-700 rounded">Rechercher</Link>
            <Link to="/contact" className="block px-4 py-2 hover:bg-blue-700 rounded">Contact</Link>
            <Link to="/login" className="block px-4 py-2 hover:bg-blue-700 rounded">Connexion</Link>
            <Link to="/signup" className="block px-4 py-2 bg-secondary rounded hover:bg-orange-600">S'inscrire</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
