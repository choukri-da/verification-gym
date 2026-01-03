
// Exemple d'utilisation dans une page du Dashboard (Hypothétique)
"use client";

import { useState } from 'react';
import Modal from '@/components/ui/Modal'; // Assurez-vous que le chemin est correct
import { AlertTriangle } from 'lucide-react';

export default function MyReservationsPage() {
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [reservationToCancel, setReservationToCancel] = useState<string | null>(null);

  const openCancelModal = (reservationId: string) => {
    setReservationToCancel(reservationId);
    setIsCancelModalOpen(true);
  };

  const confirmCancellation = () => {
    // 1. Envoyer la demande d'annulation au back-end
    console.log(`Annulation de la réservation: ${reservationToCancel}`);
    
    // 2. Fermer la modale
    setIsCancelModalOpen(false);
    setReservationToCancel(null);
    
    // 3. Afficher un Toast de succès (si vous en ajoutez plus tard)
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Mes Réservations</h1>
      
      {/* Bouton qui déclenche la modale pour l'exemple */}
      <button 
        onClick={() => openCancelModal("RES-4829")}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
      >
        Annuler Réservation (Exemple)
      </button>

      {/* --- Utilisation du composant Modale --- */}
      <Modal 
        isOpen={isCancelModalOpen} 
        onClose={() => setIsCancelModalOpen(false)} 
        title="Confirmation d'Annulation"
        size="sm" // Utilisation de la taille "sm"
      >
        <div className="text-center">
          <AlertTriangle size={48} className="mx-auto text-yellow-500 mb-4" />
          <p className="mb-6 text-gray-700">
            Êtes-vous sûr de vouloir annuler la réservation **{reservationToCancel}** ? 
            Cette action est irréversible et des frais peuvent s'appliquer.
          </p>
          <div className="flex justify-end gap-3">
            <button 
              onClick={() => setIsCancelModalOpen(false)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Non, Garder
            </button>
            <button 
              onClick={confirmCancellation}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Oui, Annuler
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}