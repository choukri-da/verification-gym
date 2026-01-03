'use client'

import { useEffect, useState } from 'react'

export default function SuggestTrainingProgram() {
  const [athletes, setAthletes] = useState<any[]>([])
  const [exercises, setExercises] = useState<any[]>([])
  const [muscles, setMuscles] = useState<string[]>([])
  const [selectedMuscle, setSelectedMuscle] = useState<string | undefined>()
  const [selectedExercises, setSelectedExercises] = useState<{
    [id_exercise: string]: { sets: string; reps: string }
  }>({})
  const [selectedAthlete, setSelectedAthlete] = useState<string | undefined>()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Mock fetch data instead of Supabase
    fetchAthletes()
    fetchMuscles()
  }, [])

  const fetchAthletes = async () => {
    // Mock data for athletes
    const data = [
      { id_adherent: 1, nom: 'Smith', prenom: 'John' },
      { id_adherent: 2, nom: 'Doe', prenom: 'Jane' },
      { id_adherent: 3, nom: 'Brown', prenom: 'Mike' },
    ]
    setAthletes(data)
  }

  const fetchMuscles = async () => {
    // Mock list of muscle groups
    const muscleList = ['Pectoraux', 'Dos', 'Jambes', 'Bras', 'Épaules']
    setMuscles(muscleList)
  }

  const fetchExercisesByMuscle = async (muscle: string) => {
    // Mock exercises per muscle
    const mockExercises = {
      'Pectoraux': [
        { id_exercise: 1, nom: 'Développé Couché' },
        { id_exercise: 2, nom: 'Pompes' },
      ],
      'Dos': [
        { id_exercise: 3, nom: 'Tractions' },
        { id_exercise: 4, nom: 'Soulevé de Terre' },
      ],
      'Jambes': [
        { id_exercise: 5, nom: 'Squats' },
        { id_exercise: 6, nom: 'Fentes' },
      ],
      'Bras': [
        { id_exercise: 7, nom: 'Curl Biceps' },
        { id_exercise: 8, nom: 'Extensions Triceps' },
      ],
      'Épaules': [
        { id_exercise: 9, nom: 'Développé Épaules' },
        { id_exercise: 10, nom: 'Élévations Latérales' },
      ],
    }

    setExercises(mockExercises[muscle as keyof typeof mockExercises] || [])
    setSelectedExercises({})
  }

  const toggleExercise = (id_exercise: string) => {
    setSelectedExercises((prev) => {
      const newState = { ...prev }
      if (newState[id_exercise]) {
        delete newState[id_exercise]
      } else {
        newState[id_exercise] = { sets: '', reps: '' }
      }
      return newState
    })
  }

  const handleSetsRepsChange = (
    id_exercise: string,
    field: 'sets' | 'reps',
    value: string
  ) => {
    setSelectedExercises((prev) => ({
      ...prev,
      [id_exercise]: {
        ...prev[id_exercise],
        [field]: value,
      },
    }))
  }

  const handleSubmit = async () => {
    if (!selectedAthlete || Object.keys(selectedExercises).length === 0) {
      alert('Veuillez sélectionner un athlète et au moins un exercice.')
      return
    }

    const programEntries = Object.entries(selectedExercises).map(([id_exercise, details]) => ({
      id_adherent: parseInt(selectedAthlete),
      id_exercise: parseInt(id_exercise),
      sets: parseInt(details.sets),
      repitions: parseInt(details.reps),
    }))

    if (programEntries.some((p) => isNaN(p.sets) || isNaN(p.repitions))) {
      alert('Assurez-vous que toutes les séries et répétitions sont remplies avec des nombres valides.')
      return
    }

    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500)) // simulate API call
    setLoading(false)

    alert('Programme d\'entraînement soumis avec succès !')
    setSelectedExercises({})
    setSelectedMuscle(undefined)
    setExercises([])
  }

  return (
    <div className="w-full space-y-6">
      {/* Sélection de l'athlète */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Athlète</label>
        <select
          value={selectedAthlete || ''}
          onChange={(e) => setSelectedAthlete(e.target.value)}
          className="w-full p-3 bg-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#68071A]"
        >
          <option value="">Sélectionner un athlète</option>
          {athletes.map((a) => (
            <option key={a.id_adherent} value={a.id_adherent.toString()}>
              {a.prenom} {a.nom}
            </option>
          ))}
        </select>
      </div>

      {/* Filtre par groupe musculaire */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300">Groupe Musculaire</label>
        <select
          value={selectedMuscle || ''}
          onChange={(e) => {
            setSelectedMuscle(e.target.value)
            fetchExercisesByMuscle(e.target.value)
          }}
          className="w-full p-3 bg-gray-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#68071A]"
        >
          <option value="">Sélectionner un groupe musculaire</option>
          {muscles.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Sélection des exercices */}
      {exercises.length > 0 && (
        <div className="space-y-4">
          <label className="text-sm font-medium text-gray-300">Exercices</label>
          <div className="space-y-3">
            {exercises.map((ex) => (
              <div key={ex.id_exercise} className="flex items-center gap-4 p-3 bg-gray-800/30 rounded-lg">
                <input
                  type="checkbox"
                  checked={!!selectedExercises[ex.id_exercise]}
                  onChange={() => toggleExercise(ex.id_exercise.toString())}
                  className="w-4 h-4 text-[#68071A] bg-gray-700 rounded focus:ring-[#68071A]"
                />
                <span className="flex-1 text-white">{ex.nom}</span>
                {selectedExercises[ex.id_exercise] && (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Séries"
                      value={selectedExercises[ex.id_exercise].sets}
                      onChange={(e) =>
                        handleSetsRepsChange(ex.id_exercise.toString(), 'sets', e.target.value)
                      }
                      className="w-20 p-2 bg-gray-700 rounded text-white focus:outline-none focus:ring-1 focus:ring-[#68071A]"
                      min="1"
                    />
                    <input
                      type="number"
                      placeholder="Répétitions"
                      value={selectedExercises[ex.id_exercise].reps}
                      onChange={(e) =>
                        handleSetsRepsChange(ex.id_exercise.toString(), 'reps', e.target.value)
                      }
                      className="w-20 p-2 bg-gray-700 rounded text-white focus:outline-none focus:ring-1 focus:ring-[#68071A]"
                      min="1"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Résumé des exercices sélectionnés */}
      {Object.keys(selectedExercises).length > 0 && (
        <div className="p-4 bg-gray-800/30 rounded-lg">
          <h3 className="font-medium text-white mb-3">Exercices sélectionnés ({Object.keys(selectedExercises).length})</h3>
          <div className="space-y-2">
            {exercises
              .filter(ex => selectedExercises[ex.id_exercise])
              .map((ex) => (
                <div key={ex.id_exercise} className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">{ex.nom}</span>
                  <span className="text-[#68071A]">
                    {selectedExercises[ex.id_exercise].sets} séries × {selectedExercises[ex.id_exercise].reps} répétitions
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Bouton de soumission */}
      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-[#68071A] text-white py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#7F1225] transition-colors"
      >
        {loading ? 'Soumission en cours...' : 'Suggérer le Programme'}
      </button>
    </div>
  )
}