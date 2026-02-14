import { useState } from 'react';
import { Link } from 'react-router-dom';

interface Parking {
  id: number;
  name: string;
  address: string;
  distance: number;
  available: number;
  total: number;
  price: number;
  rating: number;
  reviews: number;
}

const mockParkings: Parking[] = [
  {
    id: 1,
    name: 'Centre Commercial Confluence',
    address: '123 Rue de la Paix, Lyon',
    distance: 0.8,
    available: 45,
    total: 150,
    price: 2.5,
    rating: 4.5,
    reviews: 234
  },
  {
    id: 2,
    name: 'Stade de Gerland',
    address: '456 Avenue du Stade, Lyon',
    distance: 2.1,
    available: 120,
    total: 500,
    price: 1.8,
    rating: 4.2,
    reviews: 189
  },
  {
    id: 3,
    name: 'Aéroport Lyon-Saint Exupéry',
    address: '789 Boulevard de l\'Air, Lyon',
    distance: 5.3,
    available: 350,
    total: 1000,
    price: 3.5,
    rating: 4.8,
    reviews: 567
  },
  {
    id: 4,
    name: 'Parc de la Tête d\'Or',
    address: '321 Rue du Parc, Lyon',
    distance: 1.2,
    available: 15,
    total: 80,
    price: 1.5,
    rating: 4.1,
    reviews: 145
  },
];

export default function ParkingSearch() {
  const [searchLocation, setSearchLocation] = useState('');
  const [sortBy, setSortBy] = useState('distance');
  const [filteredParkings, setFilteredParkings] = useState(mockParkings);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const filtered = mockParkings.filter(p =>
      p.name.toLowerCase().includes(searchLocation.toLowerCase()) ||
      p.address.toLowerCase().includes(searchLocation.toLowerCase())
    );
    setFilteredParkings(filtered);
  };

  const handleSort = (value: string) => {
    setSortBy(value);
    let sorted = [...filteredParkings];
    
    if (value === 'distance') {
      sorted.sort((a, b) => a.distance - b.distance);
    } else if (value === 'price') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (value === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else if (value === 'available') {
      sorted.sort((a, b) => b.available - a.available);
    }
    
    setFilteredParkings(sorted);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Rechercher un parking</h1>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Localisation</label>
            <input
              type="text"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              placeholder="Entrez une adresse ou un lieu"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date d'arrivée</label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition"
            >
              Rechercher
            </button>
          </div>
        </div>
      </form>

      {/* Filters and Sort */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">{filteredParkings.length} parkings trouvés</p>
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Trier par:</label>
          <select
            value={sortBy}
            onChange={(e) => handleSort(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          >
            <option value="distance">Distance</option>
            <option value="price">Prix</option>
            <option value="rating">Évaluation</option>
            <option value="available">Places disponibles</option>
          </select>
        </div>
      </div>

      {/* Parking List */}
      <div className="space-y-4">
        {filteredParkings.map((parking) => (
          <div key={parking.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{parking.name}</h3>
                <p className="text-gray-600 text-sm">{parking.address}</p>
                <p className="text-gray-500 text-sm">📍 {parking.distance} km</p>
              </div>

              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{parking.available}</p>
                <p className="text-gray-600 text-sm">Places disponibles</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(parking.available / parking.total) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-2xl font-bold text-secondary">{parking.price.toFixed(2)}€</p>
                <p className="text-gray-600 text-sm">Par heure</p>
                <div className="flex items-center justify-center mt-2">
                  <span className="text-yellow-400">⭐</span>
                  <span className="ml-1 font-bold">{parking.rating}</span>
                  <span className="text-gray-600 text-sm ml-1">({parking.reviews})</span>
                </div>
              </div>

              <div className="text-center">
                <Link
                  to="/reservation"
                  className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition inline-block"
                >
                  Réserver
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
