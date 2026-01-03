// app/dashboard/doctor/page.tsx
"use client";

import { useState, useEffect } from "react";
import DoctorDashboardStatsGrid from "@/components/ui/dashboard/DoctorDashboard/DoctorDashboardStatsGrid";
import UpcomingMeetings from "@/components/ui/dashboard/DoctorDashboard/UpcomingEvents/UpcomingMeetings";
import LastRecords from "@/components/ui/dashboard/DoctorDashboard/LastRecords/LastRecords";

export default function DoctorDashboard() {
  const [stats, setStats] = useState({
    appointmentsToday: 0,
    inbodyTestsToday: 0,
    newPatients: 0,
    prescriptionsIssued: 0,
  });

  useEffect(() => {
    // Simulate backend stats for frontend testing
    const fetchMockStats = () => {
      const mockStats = {
        appointmentsToday: Math.floor(Math.random() * 5) + 2,
        inbodyTestsToday: Math.floor(Math.random() * 4),
        newPatients: Math.floor(Math.random() * 3),
        prescriptionsIssued: Math.floor(Math.random() * 10),
      };

      setTimeout(() => {
        setStats(mockStats);
      }, 800); // simulate loading delay
    };

    fetchMockStats();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Tableau de Bord Médecin
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Aperçu de vos activités médicales et consultations
          </p>
        </div>

        {/* Statistiques */}
        <section className="mb-8 md:mb-10">
          <DoctorDashboardStatsGrid stats={stats} />
        </section>

        {/* Grille principale */}
        <section className="flex flex-col lg:flex-row gap-6">
          {/* Réunions à venir */}
          <div className="flex-1 bg-[#0B0B0E] border border-gray-700 rounded-xl p-4 md:p-6">
            <div className="mb-4 md:mb-6">
              <h2 className="text-xl font-semibold text-white mb-2">
                Réunions à Venir
              </h2>
              <p className="text-gray-400 text-sm">
                Vos prochains rendez-vous et consultations
              </p>
            </div>
            <UpcomingMeetings />
          </div>

          {/* Derniers enregistrements */}
          <div className="flex-1 bg-[#0B0B0E] border border-gray-700 rounded-xl p-4 md:p-6">
            <LastRecords />
          </div>
        </section>

        {/* Informations supplémentaires */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Données mises à jour en temps réel
          </p>
        </div>
      </div>
    </div>
  );
}