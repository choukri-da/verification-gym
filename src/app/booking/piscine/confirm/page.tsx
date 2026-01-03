// booking/piscine/confirm/page.tsx
import { CheckCircle, Users, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PiscineConfirmationPage() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 text-center">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-cyan-600">
        <CheckCircle className="mx-auto text-cyan-600 mb-6" size={64} />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Réservation Confirmée !</h1>
        <p className="text-xl text-gray-600 mb-8">
          Votre accès à la piscine a été réservé avec succès.
        </p>

        {/* Détails de la Réservation */}
        <div className="bg-gray-50 p-6 rounded-lg text-left mb-8 border border-gray-200">
          <h2 className="text-lg font-semibold mb-3 text-[#68071A]">Détails du Créneau</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <p className="flex items-center gap-2"><Clock size={18} className="text-gray-500" /> Date & Heure: **Vendredi 28 Nov. à 14:00**</p>
            <p className="flex items-center gap-2"><Users size={18} className="text-gray-500" /> Service: **Accès Piscine (Journée)**</p>
            <p className="font-bold text-lg text-cyan-600">Prix : 1500 DZD</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-8">
          *Le paiement s'effectuera à l'arrivée au club. Veuillez vous présenter 15 minutes à l'avance.
        </p>

        <Link href="/" className="inline-flex items-center gap-2 bg-[#68071A] hover:bg-[#800920] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
          <ArrowLeft size={20} /> Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}