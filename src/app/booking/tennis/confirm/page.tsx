// src/app/booking/tennis/confirm/page.tsx
import { CheckCircle, Trophy, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TennisConfirmationPage() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 text-center">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-green-600">
        <CheckCircle className="mx-auto text-green-600 mb-6" size={64} />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Court Réservé !</h1>
        <p className="text-xl text-gray-600 mb-8">
          Votre court de tennis est réservé. Préparez vos raquettes !
        </p>

        {/* Détails de la Réservation */}
        <div className="bg-gray-50 p-6 rounded-lg text-left mb-8 border border-gray-200">
          <h2 className="text-lg font-semibold mb-3 text-[#68071A]">Détails du Court</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <p className="flex items-center gap-2"><Clock size={18} className="text-gray-500" /> Date & Heure: **Vendredi 28 Nov. à 15:30**</p>
            <p className="flex items-center gap-2"><Trophy size={18} className="text-gray-500" /> Court attribué: **Court N°3**</p>
            <p className="font-bold text-lg text-green-600">Prix : 2000 DZD</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-8">
          *L'heure de début est stricte. Paiement à la caisse du club avant votre session.
        </p>

        <Link href="/" className="inline-flex items-center gap-2 bg-[#68071A] hover:bg-[#800920] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
          <ArrowLeft size={20} /> Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}