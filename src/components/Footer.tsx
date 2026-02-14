import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">ParkViz</h3>
            <p className="text-gray-400">Gestion intelligente du stationnement pour les zones à forte densité.</p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/" className="hover:text-white transition">Accueil</Link></li>
              <li><Link to="/about" className="hover:text-white transition">À propos</Link></li>
              <li><Link to="/parking-search" className="hover:text-white transition">Rechercher</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Utilisateurs</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/login" className="hover:text-white transition">Connexion</Link></li>
              <li><Link to="/signup" className="hover:text-white transition">S'inscrire</Link></li>
              <li><Link to="/driver-dashboard" className="hover:text-white transition">Tableau de bord</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Exploitants</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/operator-dashboard" className="hover:text-white transition">Tableau de bord</Link></li>
              <li><a href="#" className="hover:text-white transition">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">&copy; 2026 ParkViz. Tous droits réservés.</p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-gray-400">
              <a href="#" className="hover:text-white transition">Conditions d'utilisation</a>
              <a href="#" className="hover:text-white transition">Politique de confidentialité</a>
              <a href="#" className="hover:text-white transition">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
