import ManageCoaches from '@/components/ui/dashboard/AdminDashboard/ManageCoaches'

export default function AdminCoachesPage() {
    return (
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#68071A]/60 scrollbar-track-transparent">
            <div className="mt-6 px-4 sm:px-6 lg:px-12 bg-[#0B0B0E] min-h-screen text-gray-200">
                {/* En-tête */}
                <div className="mb-8">
                    <h1 className="text-xl sm:text-2xl font-semibold tracking-wide text-white text-center sm:text-left">
                        Gestion des Coachs
                    </h1>
                    <p className="text-gray-400 text-sm mt-2 text-center sm:text-left">
                        Gérez les coachs et leurs affectations
                    </p>
                </div>
                
                <ManageCoaches />
            </div>
        </div>
    );
}