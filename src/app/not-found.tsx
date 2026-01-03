// src/app/not-found.tsx
import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-20 px-4 text-center bg-gray-900 text-white">
      
      {/* Code d'erreur visible et stylisé */}
      <h1 className="text-9xl font-extrabold text-[#68071A] mb-4 drop-shadow-lg animate-bounce-slow">
        404
      </h1>
      
      <h2 className="text-4xl sm:text-5xl font-bold mb-6">
        Page Introuvable
      </h2>
      
      <p className="text-lg text-gray-400 mb-10 max-w-md">
        Désolé, nous n'avons trouvé aucune correspondance pour l'adresse que vous avez demandée.
        Il se peut que le lien soit incorrect ou que la page ait été déplacée.
      </p>

      {/* Boutons d'action pour guider l'utilisateur */}
      <div className="flex flex-col sm:flex-row gap-4">
        
        {/* CTA Primaire : Réserver */}
        <Link
          href="/booking"
          className="inline-flex items-center gap-2 bg-[#68071A] hover:bg-[#800920] text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-lg active:scale-95"
        >
          <ArrowLeft size={20} />
          Réserver Maintenant
        </Link>
        
        {/* CTA Secondaire : Retour à l'accueil */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 border border-gray-600 text-gray-300 hover:bg-gray-800 py-3 px-6 rounded-xl transition-colors"
        >
          <Home size={20} />
          Retour à l'Accueil
        </Link>
      </div>
    </div>
  );
}

// Une petite classe pour l'animation du 404
const styles = `
.animate-bounce-slow {
    animation: bounce-slow 3s infinite;
}
@keyframes bounce-slow {
    0%, 100% { transform: translateY(-5%); }
    50% { transform: translateY(0); }
}
`;
// Note: Assurez-vous d'ajouter ces styles à votre fichier globals.css si vous voulez l'animation.