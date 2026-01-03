"use client";
import { useState, useEffect } from "react";

interface InBodyTest {
  id: number;
  poids: number;
  masse_musculaire: number;
  masse_grasse: number;
  score: number;
  date: string;
  adherent: {
    nom: string;
    prenom: string;
  };
}

export default function InBodyRecords() {
  const [inbodyTests, setInbodyTests] = useState<InBodyTest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInbodyTests = async () => {
      setLoading(true);
      try {
        // Simulate API delay
        await new Promise((res) => setTimeout(res, 500));

        // 🧠 Mock data
        const mockData: InBodyTest[] = [
          {
            id: 1,
            poids: 72.5,
            masse_musculaire: 34.2,
            masse_grasse: 14.5,
            score: 85,
            date: "2025-10-10",
            adherent: { nom: "Doe", prenom: "John" },
          },
          {
            id: 2,
            poids: 73.0,
            masse_musculaire: 34.5,
            masse_grasse: 14.2,
            score: 88,
            date: "2025-10-15",
            adherent: { nom: "Doe", prenom: "John" },
          },
        ];

        setInbodyTests(mockData);
      } catch (err) {
        console.error("Error loading mock data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInbodyTests();
  }, []);

  if (loading) {
    return (
      <div className="p-4 text-center">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#68071A] mx-auto mb-2"></div>
        <p className="text-gray-400">Chargement des données...</p>
      </div>
    );
  }

  if (inbodyTests.length === 0) {
    return (
      <div className="p-4 text-center text-gray-400">
        Aucun test InBody trouvé.
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-white mb-2">Historique des Tests InBody</h2>
        <p className="text-gray-400 text-sm">Vos analyses de composition corporelle</p>
      </div>

      {/* Version Desktop - Table */}
      <div className="hidden md:block">
        <div className="overflow-x-auto">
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
              {inbodyTests.map((test) => (
                <tr key={test.id} className="border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
                  <td className="px-4 py-3 text-white text-sm">
                    {test.adherent
                      ? `${test.adherent.prenom} ${test.adherent.nom}`
                      : "Inconnu"}
                  </td>
                  <td className="px-4 py-3 text-center text-gray-300 text-sm">{test.poids ?? "N/A"}</td>
                  <td className="px-4 py-3 text-center text-gray-300 text-sm">{test.masse_musculaire ?? "N/A"}</td>
                  <td className="px-4 py-3 text-center text-gray-300 text-sm">{test.masse_grasse ?? "N/A"}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      test.score >= 80 ? 'bg-green-900/30 text-green-400 border border-green-800' :
                      test.score >= 60 ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-800' :
                      'bg-red-900/30 text-red-400 border border-red-800'
                    }`}>
                      {test.score ?? "N/A"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-gray-400 text-sm">
                    {test.date ? new Date(test.date).toLocaleDateString('fr-FR') : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Version Mobile - Cards */}
      <div className="md:hidden space-y-4">
        {inbodyTests.map((test) => (
          <div key={test.id} className="bg-[#0B0B0E] border border-gray-700 rounded-lg p-4">
            {/* En-tête de la carte */}
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-white font-semibold">
                  {test.adherent ? `${test.adherent.prenom} ${test.adherent.nom}` : "Inconnu"}
                </h3>
                <p className="text-gray-400 text-sm">
                  {test.date ? new Date(test.date).toLocaleDateString('fr-FR') : "N/A"}
                </p>
              </div>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                test.score >= 80 ? 'bg-green-900/30 text-green-400 border border-green-800' :
                test.score >= 60 ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-800' :
                'bg-red-900/30 text-red-400 border border-red-800'
              }`}>
                Score: {test.score ?? "N/A"}
              </span>
            </div>

            {/* Données InBody */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="text-center p-2 bg-gray-800/30 rounded">
                <p className="text-gray-400 text-xs">Poids</p>
                <p className="text-white font-semibold">{test.poids ?? "N/A"} kg</p>
              </div>
              <div className="text-center p-2 bg-gray-800/30 rounded">
                <p className="text-gray-400 text-xs">Muscle</p>
                <p className="text-white font-semibold">{test.masse_musculaire ?? "N/A"} kg</p>
              </div>
              <div className="text-center p-2 bg-gray-800/30 rounded">
                <p className="text-gray-400 text-xs">Grasse</p>
                <p className="text-white font-semibold">{test.masse_grasse ?? "N/A"} kg</p>
              </div>
              <div className="text-center p-2 bg-gray-800/30 rounded">
                <p className="text-gray-400 text-xs">Total</p>
                <p className="text-white font-semibold">
                  {((test.masse_musculaire || 0) + (test.masse_grasse || 0)).toFixed(1)} kg
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          {inbodyTests.length} test(s) InBody trouvé(s)
        </p>
      </div>
    </div>
  );
}