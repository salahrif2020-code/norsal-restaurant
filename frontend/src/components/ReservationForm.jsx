// src/components/ReservationForm.jsx
import React, { useState } from 'react';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    date: '',
    time: '',
    numberOfGuests: '2',
    specialRequests: ''
  });

  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ text: '✅ Votre table a été réservée avec succès! Nous vous contacterons bientôt pour confirmer.', type: 'success' });
        setFormData({
          customerName: '',
          customerEmail: '',
          customerPhone: '',
          date: '',
          time: '',
          numberOfGuests: '2',
          specialRequests: ''
        });
      } else {
        setMessage({ text: '❌ Erreur lors de la réservation. Veuillez réessayer.', type: 'error' });
      }
    } catch (error) {
      setMessage({ text: '❌ Erreur de connexion au serveur.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
      <h3 className="text-2xl font-bold text-norsal-blue mb-4 text-center">
        Réservez votre table
      </h3>
      <p className="text-gray-600 text-center mb-6">
        Remplissez les informations et nous vous contacterons pour confirmation
      </p>

      {message.text && (
        <div className={`p-3 rounded-lg mb-4 text-center ${
          message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 mb-2">Nom complet *</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-norsal-blue"
              placeholder="Votre nom"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-norsal-blue"
              placeholder="exemple@email.com"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Téléphone *</label>
            <input
              type="tel"
              name="customerPhone"
              value={formData.customerPhone}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-norsal-blue"
              placeholder="0612345678"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Nombre de personnes *</label>
            <select
              name="numberOfGuests"
              value={formData.numberOfGuests}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-norsal-blue"
            >
              {[1,2,3,4,5,6,7,8,9,10].map(num => (
                <option key={num} value={num}>{num} personnes</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-norsal-blue"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">Heure *</label>
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-norsal-blue"
            >
              <option value="">Choisir l'heure</option>
              <option value="12:00">12:00</option>
              <option value="12:30">12:30</option>
              <option value="13:00">13:00</option>
              <option value="13:30">13:30</option>
              <option value="19:00">19:00</option>
              <option value="19:30">19:30</option>
              <option value="20:00">20:00</option>
              <option value="20:30">20:30</option>
              <option value="21:00">21:00</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Demandes spéciales</label>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-norsal-blue"
            placeholder="Des demandes particulières? (végétarien, allergies...)"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary py-3 text-lg"
          style={{
            backgroundColor: '#D4AF37',
            color: '#1F2937',
            padding: '12px',
            borderRadius: '8px',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Réservation en cours...' : 'Réserver maintenant 🐟'}
        </button>
      </form>
    </div>
  );
};

export default ReservationForm;