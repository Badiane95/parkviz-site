import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Trouvez une place de parking en quelques secondes</h1>
            <p className="text-xl mb-8 text-blue-100">ParkViz révolutionne la gestion du stationnement dans les zones à forte densité</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/parking-search" className="px-8 py-3 bg-secondary rounded-lg font-bold hover:bg-orange-600 transition">
                Rechercher un parking
              </Link>
              <Link to="/signup" className="px-8 py-3 bg-white text-primary rounded-lg font-bold hover:bg-gray-100 transition">
                S'inscrire maintenant
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Nos fonctionnalités</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="text-xl font-bold mb-4">Localisation en temps réel</h3>
              <p className="text-gray-600">Trouvez les parkings disponibles près de vous avec la géolocalisation GPS</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-4">Tarifs transparents</h3>
              <p className="text-gray-600">Consultez les tarifs en temps réel et réservez au meilleur prix</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-4">Réservation facile</h3>
              <p className="text-gray-600">Réservez votre place en quelques clics sur web ou mobile</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">🛣️</div>
              <h3 className="text-xl font-bold mb-4">Navigation GPS</h3>
              <p className="text-gray-600">Naviguez jusqu'à votre place réservée avec le GPS intégré</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-4">Avis et évaluations</h3>
              <p className="text-gray-600">Consultez les avis des autres utilisateurs sur les parkings</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-4">Paiement sécurisé</h3>
              <p className="text-gray-600">Payez en toute sécurité avec nos partenaires de paiement</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">50K+</div>
              <p className="text-blue-100">Utilisateurs actifs</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-blue-100">Parkings partenaires</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100K+</div>
              <p className="text-blue-100">Réservations par mois</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">4.8/5</div>
              <p className="text-blue-100">Note moyenne</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Prêt à commencer ?</h2>
          <p className="text-xl text-gray-600 mb-8">Rejoignez des milliers d'utilisateurs qui font confiance à ParkViz</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="px-8 py-3 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition">
              Créer un compte
            </Link>
            <Link to="/about" className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-bold hover:bg-primary hover:text-white transition">
              En savoir plus
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
