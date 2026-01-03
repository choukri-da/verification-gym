'use client'

import { useState, useEffect } from "react"

type UsersSearchingProps = {
  title?: string
  subtitle?: string
}

type Adherent = {
  id_adherent: number
  nom: string
  prenom: string
  email: string
}

export default function DoctorUsersSearching({
  title = "Rechercher des Utilisateurs",
  subtitle = "Trouvez des utilisateurs pour accéder à leurs profils",
}: UsersSearchingProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [users, setUsers] = useState<Adherent[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!isModalOpen) return

    const fetchUsers = async () => {
      setLoading(true)
      const mockUsers: Adherent[] = [
        { id_adherent: 1, nom: "Doe", prenom: "John", email: "john.doe@example.com" },
        { id_adherent: 2, nom: "Smith", prenom: "Anna", email: "anna.smith@example.com" },
        { id_adherent: 3, nom: "Brown", prenom: "David", email: "david.brown@example.com" },
        { id_adherent: 4, nom: "Lambert", prenom: "Sophie", email: "sophie.lambert@example.com" },
      ]

      await new Promise((resolve) => setTimeout(resolve, 500))
      setUsers(mockUsers)
      setLoading(false)
    }

    fetchUsers()
  }, [isModalOpen])

  const filteredUsers = users.filter((user) =>
    `${user.nom} ${user.prenom}`.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      {/* Carte de recherche */}
      <div
        className="bg-[#0B0B0E] border border-gray-700 rounded-xl p-6 cursor-pointer hover:bg-gray-800/30 transition-colors"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="flex flex-col justify-between h-full">
          <div>
            <div className="text-xl font-semibold text-white mb-2">{title}</div>
            {subtitle && <div className="text-sm text-gray-400">{subtitle}</div>}
          </div>
          
          <div className="text-right mt-4">
            <span className="text-sm text-[#68071A] hover:text-[#8A0E25] font-medium transition-colors">
              Rechercher
            </span>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-[#0B0B0E] border border-gray-700 text-white w-full max-w-2xl rounded-xl p-6">
            {/* En-tête du modal */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Recherche d'Utilisateurs</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-white text-xl transition-colors"
              >
                ×
              </button>
            </div>

            {/* Barre de recherche */}
            <input
              type="text"
              placeholder="Rechercher par nom..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 bg-gray-800 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#68071A] mb-6"
            />

            {/* Résultats */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {loading ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#68071A]"></div>
                </div>
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <div
                    key={user.id_adherent}
                    className="bg-gray-800/30 border border-gray-600 p-4 rounded-lg hover:bg-gray-800/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <div className="font-semibold text-white text-lg">
                          {user.prenom} {user.nom}
                        </div>
                        <div className="text-sm text-gray-400">{user.email}</div>
                      </div>
                      <div className="text-xs text-gray-500">
                        ID: {user.id_adherent}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400">
                  Aucun utilisateur trouvé.
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-gray-700">
              <p className="text-sm text-gray-500 text-center">
                {filteredUsers.length} utilisateur(s) trouvé(s)
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}