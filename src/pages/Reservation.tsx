import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Reservation() {
  const [formData, setFormData] = useState({
    parking: 'Centre Commercial Confluence',
    startDate: '',
    startTime: '09:00',
    endDate: '',
    endTime: '17:00',
    vehicleNumber: '',
    paymentMethod: 'card',
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      const confirmationNumber = 'PV' + Math.random().toString(36).substr(2, 9).toUpperCase();
      alert(`Réservation confirmée ! Numéro de confirmation: ${confirmationNumber}`);
      navigate('/driver-dashboard');
    }, 1500);
  };

  const calculatePrice = () => {
    const hours = 8; // Mock calculation
    return (hours * 2.5).toFixed(2);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Réserver une place de parking</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Reservation Form */}
        <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Parking</label>
              <select
                name="parking"
                value={formData.parking}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              >
                <option>Centre Commercial Confluence</option>
                <option>Stade de Gerland</option>
                <option>Aéroport Lyon-Saint Exupéry</option>
                <option>Parc de la Tête d'Or</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date d'arrivée</label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Heure d'arrivée</label>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date de départ</label>
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Heure de départ</label>
                <input
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Numéro d'immatriculation</label>
              <input
                type="text"
                name="vehicleNumber"
                value={formData.vehicleNumber}
                onChange={handleChange}
                required
                placeholder="AB-123-CD"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Méthode de paiement</label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              >
                <option value="card">Carte bancaire</option>
                <option value="paypal">PayPal</option>
                <option value="apple">Apple Pay</option>
                <option value="google">Google Pay</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 bg-primary text-white rounded-lg font-bold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {isLoading ? 'Traitement en cours...' : 'Confirmer la réservation'}
            </button>
          </form>
        </div>

        {/* Summary */}
        <div className="bg-gray-50 p-8 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-bold mb-6">Résumé</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Parking:</span>
              <span className="font-bold">{formData.parking}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Durée:</span>
              <span className="font-bold">8 heures</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tarif horaire:</span>
              <span className="font-bold">2.50€</span>
            </div>
            <div className="border-t pt-4 flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span className="text-primary">{calculatePrice()}€</span>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h3 className="font-bold mb-2">Inclus dans votre réservation:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✓ Place de parking réservée</li>
              <li>✓ Navigation GPS</li>
              <li>✓ Assurance incluse</li>
              <li>✓ Support 24/7</li>
            </ul>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-bold mb-2">Conditions:</h3>
            <p className="text-sm text-gray-600">
              Annulation gratuite jusqu'à 1 heure avant l'arrivée. Après, frais de 10% du montant.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
