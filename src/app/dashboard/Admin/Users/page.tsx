import AdminDeletingUsers from '@/components/ui/dashboard/AdminDashboard/users/AdminDeletingUsers'

export default function AdminUsersPage() {
    return (
        <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* En-tête */}
                <div className="mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        Gestion des Utilisateurs
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base">
                        Gérez les utilisateurs et leurs profils
                    </p>
                </div>

                {/* Section suppression d'utilisateurs */}
                <div className="mb-8">
                    <AdminDeletingUsers />
                </div>

                {/* Informations supplémentaires */}
                <div className="mt-8 text-center">
                    <p className="text-xs text-gray-500">
                        Section administration - Gestion des utilisateurs
                    </p>
                </div>
            </div>
        </div>
    );
}