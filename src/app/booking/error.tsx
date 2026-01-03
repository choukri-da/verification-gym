// src/app/booking/error.tsx
"use client"; // Doit être un Client Component

import { AlertTriangle, RotateCw, Calendar } from 'lucide-react';
import { useEffect } from 'react';
 
interface ErrorProps {
  error: Error; // L'objet erreur passé par Next.js
  reset: () => void; // La fonction pour retenter le chargement
}

export default function BookingError({ error, reset }: ErrorProps) {
  
  // Enregistrez l'erreur pour la surveillance
  useEffect(() => {
    console.error("Erreur de routage de réservation:", error);
  }, [error]);
 
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] py-16 px-4 text-center bg-gray-50">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-red-600 max-w-lg w-full">
        
        <AlertTriangle className="mx-auto text-red-600 mb-6" size={64} />
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          Oups, un problème est survenu.
        </h1>
        
        <p className="text-gray-600 mb-6">
          Nous n'avons pas pu charger les créneaux disponibles pour le moment.
        </p>

        {/* Afficher l'erreur pour le débogage (optionnel) */}
        <p className="text-sm text-red-400 italic mb-8 p-3 bg-red-50 rounded-lg overflow-auto max-h-24">
          Détail: {error.message}
        </p>
 
        <button
          onClick={
            // Tentative de recharger le segment dynamique qui a échoué
            () => reset()
          }
          className="inline-flex items-center gap-2 bg-[#68071A] hover:bg-[#800920] text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-md"
        >
          <RotateCw size={20} />
          Réessayer
        </button>
      </div>
    </div>
  );
}