import { useState } from 'react';

export default function OperatorDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Tableau de bord exploitant</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Places disponibles</p>
          <p className="text-3xl font-bold text-primary">45/150</p>
          <p className="text-sm text-gray-500 mt-2">30% occupé</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Réservations aujourd'hui</p>
          <p className="text-3xl font-bold text-secondary">23</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Revenu ce mois</p>
          <p className="text-3xl font-bold">5,420€</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Taux d'occupation</p>
          <p className="text-3xl font-bold">78%</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="flex border-b overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-4 font-bold border-b-2 transition whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Vue d'ensemble
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-4 font-bold border-b-2 transition whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Analytiques
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            className={`px-6 py-4 font-bold border-b-2 transition whitespace-nowrap ${
              activeTab === 'reservations'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Réservations
          </button>
          <button
            onClick={() => setActiveTab('pricing')}
            className={`px-6 py-4 font-bold border-b-2 transition whitespace-nowrap ${
              activeTab === 'pricing'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Tarification
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-6 py-4 font-bold border-b-2 transition whitespace-nowrap ${
              activeTab === 'settings'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Paramètres
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Vue d'ensemble</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-bold mb-4">Occupation en temps réel</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Niveau 1</span>
                        <span className="text-sm font-bold">45/50</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Niveau 2</span>
                        <span className="text-sm font-bold">38/50</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '76%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">Niveau 3</span>
                        <span className="text-sm font-bold">22/50</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '44%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="font-bold mb-4">Revenus</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Aujourd'hui</span>
                      <span className="font-bold">342.50€</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cette semaine</span>
                      <span className="font-bold">1,850€</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Ce mois</span>
                      <span className="font-bold">5,420€</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Analytiques</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold mb-4">Taux d'occupation par jour</h3>
                <div className="space-y-2">
                  {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map((day) => (
                    <div key={day} className="flex items-center">
                      <span className="w-16 text-sm">{day}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-6 ml-2">
                        <div
                          className="bg-primary h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                          style={{ width: `${60 + Math.random() * 30}%` }}
                        >
                          {Math.floor(60 + Math.random() * 30)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reservations' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Réservations d'aujourd'hui</h2>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="border rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p className="font-bold">Réservation #{i}</p>
                      <p className="text-sm text-gray-600">Place {10 + i} - 09:00 à 17:00</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">20.00€</p>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Confirmée</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Gestion des tarifs</h2>
              <div className="max-w-md space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tarif par heure</label>
                  <input type="number" value="2.50" step="0.10" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tarif journalier</label>
                  <input type="number" value="15.00" step="0.10" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tarif mensuel</label>
                  <input type="number" value="300.00" step="1" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <button className="w-full px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition">
                  Mettre à jour les tarifs
                </button>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Paramètres</h2>
              <div className="max-w-md space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom du parking</label>
                  <input type="text" value="Centre Commercial Confluence" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                  <input type="text" value="123 Rue de la Paix, Lyon" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre total de places</label>
                  <input type="number" value="150" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Horaires d'ouverture</label>
                  <input type="text" value="06:00 - 23:00" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <button className="w-full px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition">
                  Enregistrer les modifications
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
