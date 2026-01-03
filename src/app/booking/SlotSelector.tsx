// src/app/booking/SlotSelector.tsx (Version avec fond)
"use client";

import { useState } from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SlotSelectorProps {
  serviceName: string;
  confirmPath: string;
  colorClass: string;
}

const DUMMY_SLOTS = ["09:00", "10:30", "14:00", "15:30", "18:00", "20:30"];
const DUMMY_DATE = "Vendredi 28 Novembre 2025";

export default function SlotSelector({ serviceName, confirmPath, colorClass }: SlotSelectorProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const router = useRouter();

  const handleBooking = () => {
    if (selectedSlot) {
      router.push(confirmPath);
    }
  };

  return (
    // 1. Conteneur principal (min-h-screen pour l'étirer)
    <div className="relative min-h-screen bg-gray-50 font-sans">
      
      {/* 2. ARRIÈRE-PLAN FIXE AVEC IMAGE */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          // VOTRE IMAGE DE FOND EST AJOUTÉE ICI
          backgroundImage: "url('/pictures/Landingpage/Page1/Landing_page.jpg')",
        }}
      >
        {/* 3. Overlay sombre pour la lisibilité du texte blanc et des cartes */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      {/* 4. CONTENU INTERACTIF (z-10 pour passer au-dessus du fond) */}
      <div className="relative z-10 max-w-4xl mx-auto py-8 sm:py-16 px-4">
        
        {/* En-tête du service */}
        <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2 drop-shadow-md">
                Réservation: {serviceName}
            </h1>
            <p className="text-base sm:text-lg text-gray-200">
                Sélectionnez la date et l'heure souhaitées.
            </p>
        </div>

        {/* 1. SÉLECTION DE LA DATE */}
        <div className="mb-6 sm:mb-8 p-4 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl shadow-lg">
          <h2 className="text-lg sm:text-xl font-semibold mb-3 flex items-center gap-2 text-[#68071A]">
            <Calendar size={20} /> 1. Choisissez votre date
          </h2>
          <div className="text-base sm:text-lg font-medium text-gray-800 bg-gray-100 p-3 rounded-lg border">
            {DUMMY_DATE} (Simulé)
          </div>
        </div>

        {/* 2. SÉLECTION DU CRÉNEAU */}
        <div className="mb-6 sm:mb-8 p-4 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-xl shadow-lg">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2 text-[#68071A]">
            <Clock size={20} /> 2. Choisissez votre créneau horaire
          </h2>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {DUMMY_SLOTS.map(slot => (
              <button
                key={slot}
                onClick={() => setSelectedSlot(slot)}
                className={`px-4 py-2 sm:px-6 sm:py-3 rounded-full font-medium transition-all shadow-md text-sm sm:text-base
                  ${selectedSlot === slot 
                    ? `${colorClass} text-white ring-4 ring-offset-2 ring-[#68071A]`
                    : 'bg-white text-gray-800 hover:bg-gray-100 border border-gray-300'
                  }`}
              >
                {slot}
              </button>
            ))}
          </div>
          {!selectedSlot && <p className="mt-4 text-red-500 text-sm">Veuillez sélectionner un créneau pour continuer.</p>}
        </div>

        {/* 3. RÉSUMÉ ET BOUTON DE CONFIRMATION */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center bg-white p-4 sm:p-6 rounded-xl shadow-2xl border-t-4 border-[#68071A] gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm sm:text-lg font-semibold text-gray-800">Votre sélection :</p>
            <p className="text-xl sm:text-2xl font-bold text-[#68071A]">
              {selectedSlot ? `${selectedSlot} le ${DUMMY_DATE}` : 'Veuillez choisir...'}
            </p>
          </div>
          <button
            onClick={handleBooking}
            disabled={!selectedSlot}
            className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-sm sm:text-base
              ${selectedSlot 
                ? 'bg-[#68071A] hover:bg-[#800920] text-white shadow-xl' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            Confirmer la réservation <ArrowRight size={18} />
          </button>
        </div>
        
      </div>
    </div>
  );
}