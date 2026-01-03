import AdminPendingUsers from '@/components/ui/dashboard/AdminDashboard/users/AdminPendingUsers'
import EditSportsTime from '@/components/ui/dashboard/AdminDashboard/EditSportsTime'

export default function AdminDashboard(){
    return (
        <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                {/* En-tête */}
                <div className="mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                        Tableau de Bord Admin
                    </h1>
                    <p className="text-gray-400 text-sm md:text-base">
                        Gérez votre application depuis ici
                    </p>
                </div>

                {/* Section utilisateurs en attente */}
                <div className="mb-8">
                    <div className="mb-4 md:mb-6">
                        <h2 className="text-xl md:text-2xl font-semibold text-white mb-2">
                            Utilisateurs en Attente
                        </h2>
                        <p className="text-gray-400 text-sm">
                            Approuvez ou refusez les nouvelles inscriptions
                        </p>
                    </div>
                    <AdminPendingUsers />
                </div>

                {/* Informations supplémentaires */}
                <div className="mt-8 text-center">
                    <p className="text-xs text-gray-500">
                        Panel d'administration - Gestion complète
                    </p>
                </div>
            </div>
        </div>
    );
}