// src/app/booking/loading.tsx
import { Loader2, Calendar } from 'lucide-react';

export default function BookingLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-16 px-4 bg-gray-50">
      
      {/* Skeleton de l'en-tête */}
      <div className="w-full max-w-4xl mb-12">
        <div className="h-8 bg-gray-300 w-1/3 rounded-md animate-pulse mb-3"></div>
        <div className="h-5 bg-gray-200 w-1/2 rounded-md animate-pulse"></div>
      </div>

      {/* Indicateur de chargement actif */}
      <div className="flex items-center space-x-3 text-[#68071A] mb-8">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-xl font-semibold">Chargement des disponibilités...</p>
      </div>

      {/* Squelette du sélecteur de date (Simule le SlotSelector) */}
      <div className="w-full max-w-4xl space-y-6">
        
        {/* Skeleton de la date */}
        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-md">
          <div className="h-4 bg-gray-300 w-2/5 rounded-md animate-pulse mb-3"></div>
          <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
        </div>

        {/* Skeleton des créneaux */}
        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-md">
          <div className="h-4 bg-gray-300 w-3/5 rounded-md animate-pulse mb-4"></div>
          <div className="flex flex-wrap gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-10 w-20 bg-gray-200 rounded-full animate-pulse"></div>
            ))}
          </div>
        </div>
        
        {/* Skeleton du bouton */}
        <div className="h-14 bg-gray-300 w-full rounded-xl animate-pulse"></div>
      </div>
    </div>
  );
}