import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Reservation {
  id: string;
  parking: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed' | 'cancelled';
  price: number;
  confirmationNumber: string;
}

export default function DriverDashboard() {
  const [reservations] = useState<Reservation[]>([
    {
      id: '1',
      parking: 'Centre Commercial Confluence',
      startDate: '2026-02-15 09:00',
      endDate: '2026-02-15 17:00',
      status: 'active',
      price: 20.0,
      confirmationNumber: 'PVAB123CD'
    },
    {
      id: '2',
      parking: 'Stade de Gerland',
      startDate: '2026-02-10 14:00',
      endDate: '2026-02-10 18:00',
      status: 'completed',
      price: 7.2,
      confirmationNumber: 'PVEF456GH'
    },
  ]);

  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Tableau de bord</h1>
        <Link to="/parking-search" className="px-6 py-3 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition">
          Nouvelle réservation
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Réservations actives</p>
          <p className="text-3xl font-bold text-primary">1</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Réservations complétées</p>
          <p className="text-3xl font-bold text-secondary">12</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Dépenses ce mois</p>
          <p className="text-3xl font-bold">127.50€</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm">Note moyenne</p>
          <p className="text-3xl font-bold">⭐ 4.8</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-4 font-bold border-b-2 transition ${
              activeTab === 'overview'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Vue d'ensemble
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            className={`px-6 py-4 font-bold border-b-2 transition ${
              activeTab === 'reservations'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Mes réservations
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-4 font-bold border-b-2 transition ${
              activeTab === 'profile'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Mon profil
          </button>
          <button
            onClick={() => setActiveTab('vehicles')}
            className={`px-6 py-4 font-bold border-b-2 transition ${
              activeTab === 'vehicles'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Mes véhicules
          </button>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Vue d'ensemble</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-bold mb-4">Réservation active</h3>
                  <p className="text-gray-600 mb-2">Centre Commercial Confluence</p>
                  <p className="text-sm text-gray-500">15 février 2026 - 09:00 à 17:00</p>
                  <p className="text-lg font-bold text-primary mt-4">20.00€</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="font-bold mb-4">Prochaine réservation</h3>
                  <p className="text-gray-600">Aucune réservation prévue</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reservations' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Mes réservations</h2>
              <div className="space-y-4">
                {reservations.map((res) => (
                  <div key={res.id} className="border rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold">{res.parking}</h3>
                        <p className="text-gray-600 text-sm">{res.startDate} → {res.endDate}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        res.status === 'active' ? 'bg-green-100 text-green-800' :
                        res.status === 'completed' ? 'bg-gray-100 text-gray-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {res.status === 'active' ? 'Active' :
                         res.status === 'completed' ? 'Complétée' : 'Annulée'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600">Confirmation: {res.confirmationNumber}</p>
                      <p className="font-bold text-primary">{res.price.toFixed(2)}€</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Mon profil</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                  <input type="text" value="Jean" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                  <input type="text" value="Dupont" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" value="jean@example.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                  <input type="tel" value="+33 6 12 34 56 78" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                </div>
                <button className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition">
                  Mettre à jour
                </button>
              </div>
            </div>
          )}

          {activeTab === 'vehicles' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Mes véhicules</h2>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold">Peugeot 308</h3>
                      <p className="text-gray-600 text-sm">AB-123-CD</p>
                    </div>
                    <button className="text-red-600 hover:text-red-800 font-bold">Supprimer</button>
                  </div>
                </div>
              </div>
              <button className="mt-4 px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition">
                Ajouter un véhicule
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
