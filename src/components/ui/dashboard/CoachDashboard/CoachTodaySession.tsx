'use client'

import { useEffect, useState } from 'react'

interface AdherentWithGroup {
  id: number
  id_group: number
  nbr_sceances: number
  id_adherent: number
  nom: string
  prenom: string
  group_name: string
  sport_name: string
}

export default function TodaysSession() {
  const [adherents, setAdherents] = useState<AdherentWithGroup[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching today's athletes (replace later with API or new DB)
    const fetchTodaySessionAthletes = async () => {
      setLoading(true)

      // Mock example data (temporary)
      const mockData: AdherentWithGroup[] = [
        {
          id: 1,
          id_group: 10,
          nbr_sceances: 3,
          id_adherent: 101,
          nom: 'Doe',
          prenom: 'John',
          group_name: 'Groupe A',
          sport_name: 'Football',
        },
        {
          id: 2,
          id_group: 11,
          nbr_sceances: 2,
          id_adherent: 102,
          nom: 'Smith',
          prenom: 'Anna',
          group_name: 'Groupe B',
          sport_name: 'Basketball',
        },
        {
          id: 3,
          id_group: 12,
          nbr_sceances: 0,
          id_adherent: 103,
          nom: 'Martin',
          prenom: 'Pierre',
          group_name: 'Groupe C',
          sport_name: 'Natation',
        },
      ]

      // Simulate delay
      await new Promise((resolve) => setTimeout(resolve, 800))
      setAdherents(mockData)
      setLoading(false)
    }

    fetchTodaySessionAthletes()
  }, [])

  const markPresent = (recordId: number, currentCount: number) => {
    if (currentCount <= 0) return
    setAdherents((prev) =>
      prev.map((a) =>
        a.id === recordId
          ? { ...a, nbr_sceances: a.nbr_sceances - 1 }
          : a
      )
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto mb-3"></div>
          <p className="text-gray-400">Chargement des athlètes...</p>
        </div>
      </div>
    )
  }

  if (adherents.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        Aucun athlète programmé aujourd'hui.
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* En-tête */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Session d'Aujourd'hui</h2>
        <p className="text-gray-400 text-sm">
          {adherents.length} athlète(s) programmé(s)
        </p>
      </div>

      {/* Liste des athlètes */}
      <div className="space-y-3">
        {adherents.map((athlete) => (
          <div
            key={athlete.id}
            className="bg-gray-800/30 p-4 rounded-lg"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              {/* Informations athlète */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-white text-lg">
                    {athlete.prenom} {athlete.nom}
                  </h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    athlete.nbr_sceances > 0 
                      ? 'bg-green-900/30 text-green-400' 
                      : 'bg-gray-600 text-gray-400'
                  }`}>
                    {athlete.nbr_sceances > 0 ? 'Actif' : 'Terminé'}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <div>
                    <span className="font-medium text-white">Séances restantes:</span> {athlete.nbr_sceances}
                  </div>
                  <div>
                    <span className="font-medium text-white">Groupe:</span> {athlete.group_name}
                  </div>
                  <div>
                    <span className="font-medium text-white">Sport:</span> {athlete.sport_name}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => markPresent(athlete.id, athlete.nbr_sceances)}
                  disabled={athlete.nbr_sceances <= 0}
                  className="bg-[#10B981] text-white px-4 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0EA271] transition-colors"
                >
                  Présent
                </button>
                <button className="bg-gray-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-500 transition-colors">
                  Absent
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Résumé */}
      <div className="mt-6 pt-4">
        <div className="grid grid-cols-2 gap-4 text-center text-sm">
          <div className="bg-gray-800/30 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">{adherents.length}</p>
            <p className="text-gray-400">Athlètes total</p>
          </div>
          <div className="bg-gray-800/30 rounded-lg p-3">
            <p className="text-2xl font-bold text-white">
              {adherents.filter(a => a.nbr_sceances > 0).length}
            </p>
            <p className="text-gray-400">Actifs</p>
          </div>
        </div>
      </div>
    </div>
  )
}