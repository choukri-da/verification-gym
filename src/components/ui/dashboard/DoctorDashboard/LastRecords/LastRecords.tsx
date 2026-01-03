import { useState, useEffect } from "react";
import UserEvent from "../UpcomingEvents/UserEvent";
import Link from "next/link";

// Define the type for an InBody record
interface Adherent {
  nom: string;
  prenom: string;
}

interface InBodyRecord {
  id: number;
  date: string | null;
  Adherent: Adherent | Adherent[]; // Adherent can be either a single object or an array
}

export default function LastRecords() {
  const [lastRecords, setLastRecords] = useState<InBodyRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLastRecords = async () => {
      setLoading(true);
      
      // Mock data pour la démo
      const mockRecords: InBodyRecord[] = [
        {
          id: 1,
          date: new Date().toISOString(),
          Adherent: { nom: "Doe", prenom: "John" }
        },
        {
          id: 2,
          date: new Date(Date.now() - 86400000).toISOString(),
          Adherent: { nom: "Smith", prenom: "Anna" }
        },
        {
          id: 3,
          date: new Date(Date.now() - 172800000).toISOString(),
          Adherent: { nom: "Martin", prenom: "Pierre" }
        }
      ];

      // Simuler un délai de chargement
      setTimeout(() => {
        setLastRecords(mockRecords);
        setLoading(false);
      }, 600);
    };

    fetchLastRecords();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#68071A] mx-auto mb-2"></div>
          <p className="text-gray-400 text-sm">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* En-tête */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Derniers Enregistrements</h2>
          <p className="text-sm text-gray-400">Tests InBody récents</p>
        </div>
        <Link href="/dashboard/Doctor/inbody">
          <button className="text-[#68071A] font-medium hover:text-[#8A0E25] transition-colors text-sm">
            Voir tout
          </button>
        </Link>
      </div>

      {/* Liste des enregistrements */}
      <div className="space-y-3">
        {lastRecords.length > 0 ? (
          lastRecords.map((record) => {
            const adherent = Array.isArray(record.Adherent) ? record.Adherent[0] : record.Adherent;
            return (
              <UserEvent
                key={record.id}
                name={adherent.nom}
                prenom={adherent.prenom}
                date={record.date ? new Date(record.date).toLocaleDateString('fr-FR') : "Date invalide"}
                time={record.date ? new Date(record.date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : "Heure invalide"}
              />
            );
          })
        ) : (
          <div className="text-center py-6 text-gray-400">
            Aucun enregistrement disponible.
          </div>
        )}
      </div>

      {/* Résumé */}
      {lastRecords.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-700">
          <p className="text-xs text-gray-500 text-center">
            {lastRecords.length} enregistrement(s) récent(s)
          </p>
        </div>
      )}
    </div>
  );
}