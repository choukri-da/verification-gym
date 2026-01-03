"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

function ProgressBar({
  label,
  value,
  max,
  color = "#68071A",
}: {
  label: string;
  value: number;
  max: number;
  color?: string;
}) {
  const percent = Math.min((value / max) * 100, 100);

  return (
    <div className="mb-6 w-full">
      <div className="flex justify-between mb-2">
        <span className="text-gray-300 font-medium text-sm">{label}</span>
        <div className="text-right">
          <span className="text-white font-bold text-sm">{value.toFixed(1)} kg</span>
          <span className="text-gray-500 text-xs ml-1">/ {max} kg</span>
        </div>
      </div>
      <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-3 rounded-full transition-all duration-500 ease-out"
          style={{ 
            width: `${percent}%`,
            backgroundColor: color,
            boxShadow: `0 0 8px ${color}40`
          }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-gray-500 text-xs">0 kg</span>
        <span className="text-gray-500 text-xs">{max} kg</span>
      </div>
    </div>
  );
}

export default function BodyCompositionProgress() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [latestData, setLatestData] = useState<{
    poids: number;
    masse_musculaire: number;
    masse_grasse: number;
  } | null>(null);

  useEffect(() => {
    async function fetchLatestInBody() {
      setLoading(true);
      setErrorMsg(null);

      try {
        // Simulate a small delay to mimic a real API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        // 🧠 Mock InBody data
        const mockData = {
          poids: 72.5,
          masse_musculaire: 34.2,
          masse_grasse: 14.5,
        };

        setLatestData(mockData);
      } catch (err) {
        setErrorMsg("Une erreur est survenue lors du chargement des données.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchLatestInBody();
  }, []);

  if (loading) {
    return (
      <Card className="bg-gradient-to-br from-[#0B0B0E] to-[#16161A] border border-[#68071A]/20 shadow-xl rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A]"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (errorMsg) {
    return (
      <Card className="bg-gradient-to-br from-[#0B0B0E] to-[#16161A] border border-[#68071A]/20 shadow-xl rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32 text-red-400">
            <p className="text-center">{errorMsg}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!latestData) {
    return (
      <Card className="bg-gradient-to-br from-[#0B0B0E] to-[#16161A] border border-[#68071A]/20 shadow-xl rounded-2xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32 text-gray-400">
            <p className="text-center">Aucune donnée disponible.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Define max values for progress bars with different colors
  const maxWeight = 150;
  const maxMuscle = 80;
  const maxFat = 60;

  return (
    <Card className="bg-gradient-to-br from-[#0B0B0E] to-[#16161A] border border-gray-700/20 shadow-xl rounded-2xl hover:border-gray-700/40 transition-all">
      <CardContent className="p-6">
        {/* En-tête */}
        <div className="mb-6">
          <h2 className="text-xl font-bold italic text-white mb-2">
            Composition Corporelle
          </h2>
          <p className="text-gray-400 text-sm">
            Analyse détaillée de votre masse corporelle
          </p>
        </div>

        {/* Progress Bars */}
        <div className="space-y-2">
          <ProgressBar 
            label="Poids Total" 
            value={latestData.poids} 
            max={maxWeight}
            color="#68071A"
          />
          <ProgressBar 
            label="Masse Musculaire" 
            value={latestData.masse_musculaire} 
            max={maxMuscle}
            color="#10B981"
          />
          <ProgressBar 
            label="Masse Grasse" 
            value={latestData.masse_grasse} 
            max={maxFat}
            color="#EF4444"
          />
        </div>

        {/* Légende des couleurs */}
        <div className="mt-6 pt-4 border-t border-gray-700">
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="flex items-center justify-center p-2 bg-[#68071A]/10 rounded border border-[#68071A]/30">
              <div className="w-2 h-2 rounded-full bg-[#68071A] mr-1"></div>
              <span className="text-[#68071A]">Poids</span>
            </div>
            <div className="flex items-center justify-center p-2 bg-[#10B981]/10 rounded border border-[#10B981]/30">
              <div className="w-2 h-2 rounded-full bg-[#10B981] mr-1"></div>
              <span className="text-[#10B981]">Muscle</span>
            </div>
            <div className="flex items-center justify-center p-2 bg-[#EF4444]/10 rounded border border-[#EF4444]/30">
              <div className="w-2 h-2 rounded-full bg-[#EF4444] mr-1"></div>
              <span className="text-[#EF4444]">Grasse</span>
            </div>
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Dernière mise à jour: {new Date().toLocaleDateString('fr-FR')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}