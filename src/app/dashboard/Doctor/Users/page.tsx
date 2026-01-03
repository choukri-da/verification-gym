"use client";
import React from 'react';
import UsersSearching from '@/components/ui/dashboard/DoctorDashboard/DoctorUsersSearching';

export default function UsersPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Composant de recherche */}
        <UsersSearching
          title="Rechercher des Utilisateurs"
          subtitle="Trouvez des utilisateurs pour accéder à leurs profils"
        />
      </div>
    </div>
  );
}