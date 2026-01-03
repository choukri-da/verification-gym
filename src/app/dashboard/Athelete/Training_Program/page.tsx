'use client'

import { useState, useEffect } from 'react'
import Training_Program from '@/components/ui/dashboard/dashboardcard/Training_Program'

export default function TrainingProgram() {
  const [loading, setLoading] = useState(true)
  const [adherentId, setAdherentId] = useState<number | null>(null)

  // Simulate loading or mock data instead of fetching from Supabase
  useEffect(() => {
    // Mocked ID for now, since Supabase is disconnected
    const mockAdherentId = 1
    setTimeout(() => {
      setAdherentId(mockAdherentId)
      setLoading(false)
    }, 800)
  }, [])

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* En-tête de la page */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Programme d'Entraînement
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Créez et gérez vos programmes d'entraînement personnalisés
          </p>
        </div>

        {/* Contenu principal */}
        <div className="bg-[#0B0B0E] border border-gray-700 rounded-xl p-4 md:p-6">
          <div className="mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-semibold text-white mb-2">
              Mon Programme d'Entraînement
            </h2>
            <p className="text-gray-400 text-sm">
              Programme personnalisé selon vos objectifs et votre niveau
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto mb-3"></div>
                <p className="text-gray-400">Chargement du programme...</p>
              </div>
            </div>
          ) : adherentId ? (
            <Training_Program adherentId={adherentId} />
          ) : (
            <div className="text-center py-8">
              <p className="text-red-400 bg-red-900/20 border border-red-800 rounded-lg p-4 inline-block">
                Impossible de charger votre programme d'entraînement.
              </p>
            </div>
          )}
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Pour modifier votre programme, contactez votre coach.
          </p>
        </div>
      </div>
    </div>
  )
}