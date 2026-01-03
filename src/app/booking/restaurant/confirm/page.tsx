// booking/restaurant/confirm/page.tsx
import { CheckCircle, Utensils, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function RestaurantConfirmationPage() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 text-center">
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-t-8 border-orange-600">
        <CheckCircle className="mx-auto text-orange-600 mb-6" size={64} />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Table Réservée !</h1>
        <p className="text-xl text-gray-600 mb-8">
          Votre table au restaurant a été enregistrée.
        </p>

        {/* Détails de la Réservation */}
        <div className="bg-gray-50 p-6 rounded-lg text-left mb-8 border border-gray-200">
          <h2 className="text-lg font-semibold mb-3 text-[#68071A]">Détails de la Table</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <p className="flex items-center gap-2"><Calendar size={18} className="text-gray-500" /> Date & Heure: **Vendredi 28 Nov. à 20:30**</p>
            <p className="flex items-center gap-2"><Utensils size={18} className="text-gray-500" /> Service: **Dîner pour 4 personnes**</p>
            <p className="font-bold text-lg text-orange-600">Frais : Gratuit</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-8">
          *Veuillez signaler tout retard. Les tables sont maintenues pour une durée limitée.
        </p>

        <Link href="/" className="inline-flex items-center gap-2 bg-[#68071A] hover:bg-[#800920] text-white font-semibold py-3 px-6 rounded-xl transition-colors">
          <ArrowLeft size={20} /> Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}