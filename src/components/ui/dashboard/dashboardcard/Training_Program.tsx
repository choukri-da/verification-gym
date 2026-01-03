"use client";

import { useEffect, useState } from "react";

type ProgramEntry = {
  id_program: number;
  repitions: number;
  sets: number;
  Exercise: {
    nom: string;
    muscle: string;
  } | null;
};

export default function AthleteTrainingProgram({
  adherentId,
}: {
  adherentId: number;
}) {
  const [programs, setPrograms] = useState<ProgramEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching from API or context (no Supabase)
    setLoading(true);

    // Temporary mock or external data fetch logic
    const timer = setTimeout(() => {
      // Example static data (can be replaced with real API later)
      const sampleData: ProgramEntry[] = [
        {
          id_program: 1,
          repitions: 12,
          sets: 3,
          Exercise: { nom: "Développé Couché", muscle: "Pectoraux" },
        },
        {
          id_program: 2,
          repitions: 10,
          sets: 4,
          Exercise: { nom: "Squat", muscle: "Jambes" },
        },
        {
          id_program: 3,
          repitions: 15,
          sets: 3,
          Exercise: { nom: "Soulevé de Terre", muscle: "Dos" },
        },
        {
          id_program: 4,
          repitions: 12,
          sets: 3,
          Exercise: { nom: "Curl Biceps", muscle: "Bras" },
        },
      ];

      setPrograms(sampleData);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [adherentId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto mb-3"></div>
          <p className="text-gray-400">Chargement du programme...</p>
        </div>
      </div>
    );
  }

  if (programs.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-400 bg-gray-800/30 border border-gray-700 rounded-lg p-4 inline-block">
          Aucun programme d'entraînement trouvé.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* En-tête du programme */}
      <div className="mb-6 text-center">
        <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
          Programme Hebdomadaire
        </h3>
        <p className="text-gray-400 text-sm">
          {programs.length} exercice(s) programmé(s)
        </p>
      </div>

      {/* Liste des exercices */}
      <div className="space-y-3">
        {programs.map((program) => (
          <div
            key={program.id_program}
            className="bg-gray-800/30 border border-gray-700 rounded-lg p-4 hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
              {/* Informations de l'exercice */}
              <div className="flex-1">
                <h4 className="font-semibold text-white text-lg mb-1">
                  {program.Exercise?.nom || "Exercice sans nom"}
                </h4>
                <div className="flex flex-wrap gap-2 text-sm">
                  <span className="bg-[#68071A]/20 text-[#68071A] px-2 py-1 rounded-full border border-[#68071A]/30">
                    {program.Exercise?.muscle || "N/A"}
                  </span>
                </div>
              </div>

              {/* Séries et répétitions */}
              <div className="flex gap-4 md:gap-6 text-center">
                <div>
                  <p className="text-2xl font-bold text-white">{program.sets}</p>
                  <p className="text-xs text-gray-400">Séries</p>
                </div>
                <div className="w-px bg-gray-600"></div>
                <div>
                  <p className="text-2xl font-bold text-white">{program.repitions}</p>
                  <p className="text-xs text-gray-400">Répétitions</p>
                </div>
              </div>
            </div>

            {/* Indicateur de statut */}
            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs text-gray-500">
                ID: {program.id_program}
              </span>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-xs text-green-400">Actif</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Résumé du programme */}
      <div className="mt-6 pt-4 border-t border-gray-700">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-gray-800/30 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">{programs.length}</p>
            <p className="text-xs text-gray-400">Exercices</p>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">
              {programs.reduce((acc, prog) => acc + prog.sets, 0)}
            </p>
            <p className="text-xs text-gray-400">Séries totales</p>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">
              {programs.reduce((acc, prog) => acc + prog.repitions, 0)}
            </p>
            <p className="text-xs text-gray-400">Répétitions totales</p>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">
              {programs.reduce((acc, prog) => acc + (prog.sets * prog.repitions), 0)}
            </p>
            <p className="text-xs text-gray-400">Mouvements totaux</p>
          </div>
        </div>
      </div>
    </div>
  );
}