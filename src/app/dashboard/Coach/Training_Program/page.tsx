import SuggestTrainingProgram from "@/components/ui/dashboard/CoachDashboard/Training_program/SuggestTrainingProgram";

export default function TrainingProgram() {
  return (
    <div className="min-h-screen bg-[#0B0B0E] text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* En-tête de la page */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Programme d'Entraînement
          </h1>
          <p className="text-gray-400 text-sm md:text-base">
            Créez et gérez les programmes d'entraînement pour vos athlètes
          </p>
        </div>

        {/* Formulaire de programme d'entraînement */}
        <div className="bg-[#0B0B0E] rounded-xl p-4 md:p-6">
          <SuggestTrainingProgram />
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Les programmes sont adaptés au niveau et aux objectifs de chaque athlète
          </p>
        </div>
      </div>
    </div>
  );
}