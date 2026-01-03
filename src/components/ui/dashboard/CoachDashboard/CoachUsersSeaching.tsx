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

export default function CoachUsersSearching({
  title = "Rechercher des Utilisateurs",
  subtitle = "Filtrez et trouvez les membres sous votre coaching",
}: UsersSearchingProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [users, setUsers] = useState<Adherent[]>([])

  useEffect(() => {
    if (!isModalOpen) return

    // Simulate fetching users (temporary mock data)
    const fetchUsers = async () => {
      const mockUsers: Adherent[] = [
        {
          id_adherent: 1,
          nom: "Doe",
          prenom: "John",
          email: "john.doe@example.com",
        },
        {
          id_adherent: 2,
          nom: "Smith",
          prenom: "Anna",
          email: "anna.smith@example.com",
        },
        {
          id_adherent: 3,
          nom: "Brown",
          prenom: "David",
          email: "david.brown@example.com",
        },
      ]

      // simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 600))
      setUsers(mockUsers)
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
        className="w-full bg-[#0B0B0E] rounded-xl p-6 cursor-pointer hover:bg-gray-800/20 transition-colors"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
          </div>
          <button className="bg-[#68071A] text-white px-4 py-2 rounded-lg font-medium w-full sm:w-auto">
            Rechercher
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-auto">
          <div className="bg-[#0B0B0E] text-white w-full max-w-4xl rounded-xl p-6">
            {/* En-tête du modal */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Recherche d'Utilisateurs</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-2xl text-gray-400 hover:text-white transition-colors"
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
              className="w-full mb-6 p-3 bg-gray-800 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#68071A]"
            />

            {/* Résultats */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <div
                    key={user.id_adherent}
                    className="bg-gray-800/30 p-4 rounded-lg hover:bg-gray-800/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <div className="text-lg font-semibold text-white">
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

            {/* Footer du modal */}
            <div className="mt-6 pt-4">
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