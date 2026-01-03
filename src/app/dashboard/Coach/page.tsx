'use client';
import CoachStats from "@/components/ui/dashboard/CoachDashboard/CoachStats";
import CoachUsersSearching from "@/components/ui/dashboard/CoachDashboard/CoachUsersSeaching";
import AddUsersDiet from "@/components/ui/dashboard/CoachDashboard/Diet/AddUsersDiet";
import CoachTodaySession from "@/components/ui/dashboard/CoachDashboard/CoachTodaySession";
import { useState } from "react";

export default function Coach() {
  const [stats] = useState({
    totalUsers: 25,
    dietsToday: 7,
    upcomingSessions: 3,
  });

  const recentActivities = [
    { id: 1, user: "John Doe", action: "Updated diet", time: "2h ago" },
    { id: 2, user: "Jane Smith", action: "Completed workout", time: "4h ago" },
    { id: 3, user: "Carlos Ruiz", action: "Scheduled session", time: "1d ago" },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Tableau de Bord Coach
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Gérez vos athlètes et programmes d'entraînement
          </p>
        </div>

        {/* Stats */}
        <div className="mb-6 md:mb-8">
          <CoachStats stats={stats} />
        </div>

        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6 md:mb-8">
          {/* Recherche d'utilisateurs */}
          <div className="bg-[#0B0B0E] border border-gray-700 rounded-xl md:p-2">
            <CoachUsersSearching
              title="Rechercher des Utilisateurs"
              subtitle="Trouvez des utilisateurs pour accéder à leurs profils"
            />
          </div>

          {/* Ajout de régime alimentaire */}
          <div className="bg-[#0B0B0E] border border-gray-700 rounded-xl md:p-2">
            <AddUsersDiet />
          </div>
        </div>

        {/* Athlètes du groupe */}
        <div className="bg-[#0B0B0E] border border-gray-700 rounded-xl p-4 md:p-6">
          <div className="mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">
              Athlètes du Groupe
            </h2>
            <p className="text-gray-400 text-sm">
              Sessions et activités de vos athlètes aujourd'hui
            </p>
          </div>
          <CoachTodaySession />
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            {stats.totalUsers} athlète(s) total • {stats.upcomingSessions} session(s) à venir
          </p>
        </div>
      </div>
    </div>
  );
}