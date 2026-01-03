"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AtheleteInbodyrecords from "@/components/ui/dashboard/dashboardcard/AtheleteInbodyrecords";
import BookInbody from "@/components/ui/dashboard/dashboardcard/BookInbody";

export default function BookInbodyStandalone() {
  const router = useRouter();
  const [adherentId, setAdherentId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate user loading
    const timer = setTimeout(() => {
      // 👇 Mock adherent ID
      setAdherentId(1);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-[#0B0B0E] to-[#16161A]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#68071A] mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg font-semibold">
            Chargement des données...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0B0E] to-[#16161A] text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* En-tête de la page */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Tests InBody
          </h1>
          <p className="text-gray-400">
            Gérez vos analyses de composition corporelle
          </p>
        </div>

        {/* 🧩 Composants InBody - Flex Column */}
        <div className="flex flex-col gap-6">
          {/* Historique des tests */}
          <div className="bg-[#0B0B0E] border border-gray-700 rounded-xl p-6">
            <AtheleteInbodyrecords />
          </div>

          {/* Réservation de test */}
          <div className="bg-[#0B0B0E] border border-gray-700 rounded-xl p-6">
            <BookInbody adherentId={adherentId!} />
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Pour toute question concernant vos tests InBody, contactez votre coach.
          </p>
        </div>
      </div>
    </div>
  );
}