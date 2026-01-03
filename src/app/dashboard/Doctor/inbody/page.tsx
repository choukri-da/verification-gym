'use client';

import { useState, useEffect } from 'react';
import InBodysComponent from '@/components/ui/dashboard/DoctorDashboard/InBodysComponent';

export default function InBodyRecords() {
  const [inbodyTests, setInbodyTests] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [nameFilter, setNameFilter] = useState('');
  const [showOverlayForm, setShowOverlayForm] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    weight: '',
    muscleMass: '',
    fatMass: '',
    score: '',
  });
  const [loading, setLoading] = useState(true);

  // ✅ Mock fetch data instead of Supabase
  useEffect(() => {
    const fetchMockData = () => {
      const mockUsers = [
        { id_adherent: 1, nom: 'Smith', prenom: 'John' },
        { id_adherent: 2, nom: 'Doe', prenom: 'Jane' },
        { id_adherent: 3, nom: 'Brown', prenom: 'Chris' },
      ];

      const mockInbodyTests = [
        {
          id: 1,
          poids: 72,
          masse_musculaire: 32,
          masse_grasse: 15,
          score: 85,
          date: '2025-10-15',
          Adherent: { nom: 'Smith', prenom: 'John' },
        },
        {
          id: 2,
          poids: 68,
          masse_musculaire: 30,
          masse_grasse: 18,
          score: 78,
          date: '2025-10-14',
          Adherent: { nom: 'Doe', prenom: 'Jane' },
        },
      ];

      setTimeout(() => {
        setUsers(mockUsers);
        setInbodyTests(mockInbodyTests);
        setLoading(false);
      }, 500); // simulate loading delay
    };

    fetchMockData();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ✅ Add mock InBody record (local only)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedUser = users.find(u => u.id_adherent === Number(formData.userId));

    const newTest = {
      id: inbodyTests.length + 1,
      poids: parseFloat(formData.weight),
      masse_musculaire: parseFloat(formData.muscleMass),
      masse_grasse: parseFloat(formData.fatMass),
      score: parseFloat(formData.score),
      date: new Date().toISOString().split('T')[0],
      Adherent: selectedUser
        ? { nom: selectedUser.nom, prenom: selectedUser.prenom }
        : { nom: 'Unknown', prenom: '' },
    };

    setInbodyTests(prev => [newTest, ...prev]);
    setShowOverlayForm(false);
    setFormData({ userId: '', weight: '', muscleMass: '', fatMass: '', score: '' });
  };

  const filteredInbodyTests = inbodyTests.filter(test => {
    const fullName = `${test.Adherent?.prenom || ''} ${test.Adherent?.nom || ''}`.toLowerCase();
    return fullName.includes(nameFilter.toLowerCase());
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0E] text-white p-6 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#68071A] mx-auto mb-4"></div>
          <p className="text-gray-400">Chargement des tests InBody...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Tests InBody
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Gestion des analyses de composition corporelle
          </p>
        </div>

        {/* Filtre par nom */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Filtrer par nom..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
            className="w-full max-w-sm p-3 bg-gray-800 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#68071A]"
          />
        </div>

        {/* Version Desktop - Tableau complet */}
        <div className="hidden md:block mb-8 overflow-x-auto">
          <table className="min-w-full bg-[#0B0B0E] border border-gray-700 rounded-lg">
            <thead>
              <tr className="bg-gray-800 text-left text-sm font-semibold text-gray-300">
                <th className="px-4 py-3 border-b border-gray-700">Nom</th>
                <th className="px-4 py-3 border-b border-gray-700 text-center">Poids (kg)</th>
                <th className="px-4 py-3 border-b border-gray-700 text-center">Muscle (kg)</th>
                <th className="px-4 py-3 border-b border-gray-700 text-center">Grasse (kg)</th>
                <th className="px-4 py-3 border-b border-gray-700 text-center">Score</th>
                <th className="px-4 py-3 border-b border-gray-700 text-center">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredInbodyTests.map(test => (
                <tr key={test.id} className="border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
                  <td className="px-4 py-3 text-white">
                    {test.Adherent
                      ? `${test.Adherent.prenom} ${test.Adherent.nom}`
                      : 'Inconnu'}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-300">{test.poids}</td>
                  <td className="px-4 py-3 text-center text-gray-300">{test.masse_musculaire}</td>
                  <td className="px-4 py-3 text-center text-gray-300">{test.masse_grasse}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      test.score >= 80 ? 'bg-green-900/30 text-green-400 border border-green-800' :
                      test.score >= 60 ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-800' :
                      'bg-red-900/30 text-red-400 border border-red-800'
                    }`}>
                      {test.score ?? 'N/A'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-gray-400">
                    {test.date ? new Date(test.date).toLocaleDateString('fr-FR') : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Version Mobile - Cartes simplifiées */}
        <div className="md:hidden space-y-4 mb-8">
          {filteredInbodyTests.map(test => (
            <div key={test.id} className="bg-gray-800/30 border border-gray-700 rounded-lg p-4">
              {/* En-tête avec nom et score */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-white font-semibold">
                    {test.Adherent ? `${test.Adherent.prenom} ${test.Adherent.nom}` : 'Inconnu'}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {test.date ? new Date(test.date).toLocaleDateString('fr-FR') : 'N/A'}
                  </p>
                </div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  test.score >= 80 ? 'bg-green-900/30 text-green-400 border border-green-800' :
                  test.score >= 60 ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-800' :
                  'bg-red-900/30 text-red-400 border border-red-800'
                }`}>
                  Score: {test.score ?? 'N/A'}
                </span>
              </div>

              {/* Données InBody */}
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="bg-gray-800/50 rounded p-2">
                  <p className="text-gray-400 text-xs">Poids</p>
                  <p className="text-white font-semibold">{test.poids} kg</p>
                </div>
                <div className="bg-gray-800/50 rounded p-2">
                  <p className="text-gray-400 text-xs">Muscle</p>
                  <p className="text-white font-semibold">{test.masse_musculaire} kg</p>
                </div>
                <div className="bg-gray-800/50 rounded p-2">
                  <p className="text-gray-400 text-xs">Grasse</p>
                  <p className="text-white font-semibold">{test.masse_grasse} kg</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredInbodyTests.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            Aucun test InBody trouvé.
          </div>
        )}

        {/* Bouton d'ajout */}
        <div className="flex justify-center">
          <InBodysComponent
            backgroundImage=""
            subtitle=""
            linkLabel="Ajouter"
            onClick={() => setShowOverlayForm(true)}
          />
        </div>

        {/* Overlay form */}
        {showOverlayForm && (
          <div className="fixed inset-0 bg-black/80 z-50 flex justify-center items-center p-4">
            <form
              onSubmit={handleSubmit}
              className="bg-[#0B0B0E] border border-gray-700 text-white p-6 rounded-xl w-full max-w-md mx-auto space-y-4 relative"
            >
              <button
                type="button"
                onClick={() => setShowOverlayForm(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
              >
                ×
              </button>

              <h2 className="text-xl font-bold text-white mb-4">Nouveau Test InBody</h2>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Utilisateur
                </label>
                <select
                  value={formData.userId}
                  onChange={(e) => setFormData(prev => ({ ...prev, userId: e.target.value }))}
                  className="w-full p-3 bg-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#68071A]"
                  required
                >
                  <option value="">Sélectionner un utilisateur</option>
                  {users.map(user => (
                    <option key={user.id_adherent} value={user.id_adherent}>
                      {user.prenom} {user.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Poids (kg)
                </label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#68071A]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Masse Musculaire (kg)
                </label>
                <input
                  type="number"
                  name="muscleMass"
                  value={formData.muscleMass}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#68071A]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Masse Grasse (kg)
                </label>
                <input
                  type="number"
                  name="fatMass"
                  value={formData.fatMass}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#68071A]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Score
                </label>
                <input
                  type="number"
                  name="score"
                  value={formData.score}
                  onChange={handleChange}
                  className="w-full p-3 bg-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#68071A]"
                  required
                  min="0"
                  max="100"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowOverlayForm(false)}
                  className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-[#68071A] text-white px-4 py-2 rounded-lg hover:bg-[#7F1225] transition-colors"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}