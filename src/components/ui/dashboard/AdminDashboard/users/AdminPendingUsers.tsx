'use client'

import { useEffect, useState } from 'react'

type Adherent = {
  id_adherent: number
  nom: string
  prenom: string
  email: string
  age: number
}

export default function AdminPendingUsers() {
  const [users, setUsers] = useState<Adherent[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  useEffect(() => {
    fetchPendingUsers()
  }, [])

  const fetchPendingUsers = async () => {
    setLoading(true)
    
    // Mock data pour la démo
    const mockUsers: Adherent[] = [
      { id_adherent: 1, nom: "Doe", prenom: "John", email: "john.doe@example.com", age: 25 },
      { id_adherent: 2, nom: "Smith", prenom: "Anna", email: "anna.smith@example.com", age: 30 },
      { id_adherent: 3, nom: "Brown", prenom: "David", email: "david.brown@example.com", age: 22 },
      { id_adherent: 4, nom: "Martin", prenom: "Sophie", email: "sophie.martin@example.com", age: 28 },
    ]

    setTimeout(() => {
      setUsers(mockUsers)
      setLoading(false)
    }, 800)
  }

  const updateUserStatus = async (id: number, status: 'true' | 'false') => {
    // Simulation de mise à jour
    setUsers(prev => prev.filter(user => user.id_adherent !== id))
  }

  const totalPages = Math.ceil(users.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedUsers = users.slice(startIndex, startIndex + itemsPerPage)

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto mb-3"></div>
          <p className="text-gray-400">Chargement des utilisateurs...</p>
        </div>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        Aucun utilisateur en attente d'approbation.
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Version Desktop - Tableau */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full bg-[#0B0B0E] border border-gray-700 rounded-lg">
          <thead>
            <tr className="bg-gray-800 text-left text-sm font-semibold text-gray-300">
              <th className="px-4 py-3 border-b border-gray-700">ID</th>
              <th className="px-4 py-3 border-b border-gray-700">Nom</th>
              <th className="px-4 py-3 border-b border-gray-700">Email</th>
              <th className="px-4 py-3 border-b border-gray-700">Âge</th>
              <th className="px-4 py-3 border-b border-gray-700 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers.map(user => (
              <tr key={user.id_adherent} className="border-b border-gray-700 hover:bg-gray-800/50 transition-colors">
                <td className="px-4 py-3 text-white">{user.id_adherent}</td>
                <td className="px-4 py-3 text-white">{user.prenom} {user.nom}</td>
                <td className="px-4 py-3 text-gray-300">{user.email}</td>
                <td className="px-4 py-3 text-gray-300">{user.age} ans</td>
                <td className="px-4 py-3 text-center space-x-2">
                  <button
                    onClick={() => updateUserStatus(user.id_adherent, 'true')}
                    className="bg-[#10B981] text-white px-3 py-2 rounded-lg hover:bg-[#0EA271] transition-colors text-sm font-medium"
                  >
                    Approuver
                  </button>
                  <button
                    onClick={() => updateUserStatus(user.id_adherent, 'false')}
                    className="bg-[#EF4444] text-white px-3 py-2 rounded-lg hover:bg-[#DC2626] transition-colors text-sm font-medium"
                  >
                    Refuser
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Version Mobile - Cartes */}
      <div className="md:hidden space-y-4">
        {paginatedUsers.map(user => (
          <div key={user.id_adherent} className="bg-gray-800/30 border border-gray-700 rounded-lg p-4">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-white text-lg">{user.prenom} {user.nom}</h3>
                  <p className="text-gray-400 text-sm">{user.email}</p>
                </div>
                <span className="text-xs text-gray-500">ID: {user.id_adherent}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300 text-sm">Âge: {user.age} ans</span>
                <div className="flex space-x-2">
                  <button
                    onClick={() => updateUserStatus(user.id_adherent, 'true')}
                    className="bg-[#10B981] text-white px-3 py-1 rounded text-xs font-medium hover:bg-[#0EA271] transition-colors"
                  >
                    ✓
                  </button>
                  <button
                    onClick={() => updateUserStatus(user.id_adherent, 'false')}
                    className="bg-[#EF4444] text-white px-3 py-1 rounded text-xs font-medium hover:bg-[#DC2626] transition-colors"
                  >
                    ✗
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          ← Précédent
        </button>
        <span className="text-sm text-gray-400">
          Page {currentPage} sur {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Suivant →
        </button>
      </div>
    </div>
  )
}