"use client";

import { useState, useEffect } from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import { Card, CardContent } from "@/components/ui/card";

const MONTH_LABELS = [
  "Jan", "Fév", "Mar", "Avr", "Mai", "Jun",
  "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc",
];

export default function Statistics() {
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [chartX, setChartX] = useState<string[]>([]);
  const [seriesData, setSeriesData] = useState<{
    poids: (number | null)[];
    masse_musculaire: (number | null)[];
    masse_grasse: (number | null)[];
  }>({ poids: [], masse_musculaire: [], masse_grasse: [] });

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setErrorMsg(null);

      try {
        // ---- MOCK DATA ----
        const mockRecords = [
          { date: "2025-01-15", poids: 70, masse_musculaire: 55, masse_grasse: 15 },
          { date: "2025-02-15", poids: 72, masse_musculaire: 56, masse_grasse: 16 },
          { date: "2025-03-15", poids: 74, masse_musculaire: 57, masse_grasse: 17 },
          { date: "2025-04-15", poids: 73, masse_musculaire: 58, masse_grasse: 15 },
          { date: "2025-05-15", poids: 75, masse_musculaire: 59, masse_grasse: 14 },
          { date: "2025-06-15", poids: 76, masse_musculaire: 60, masse_grasse: 13 },
        ];

        // simulate network delay
        await new Promise((r) => setTimeout(r, 600));

        // Bucket records by month index 0–11
        const buckets = {
          poids: Array(12).fill(null).map(() => [] as number[]),
          masse_musculaire: Array(12).fill(null).map(() => [] as number[]),
          masse_grasse: Array(12).fill(null).map(() => [] as number[]),
        };

        mockRecords.forEach((r) => {
          const date = new Date(r.date);
          const idx = date.getMonth();
          buckets.poids[idx].push(r.poids);
          buckets.masse_musculaire[idx].push(r.masse_musculaire);
          buckets.masse_grasse[idx].push(r.masse_grasse);
        });

        const avg = (arr: number[]) =>
          arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;

        const aggPoids = buckets.poids.map(avg);
        const aggMuscle = buckets.masse_musculaire.map(avg);
        const aggGrasse = buckets.masse_grasse.map(avg);

        // Only include months with data
        const validIdx = aggPoids
          .map((_, i) =>
            aggPoids[i] !== null || aggMuscle[i] !== null || aggGrasse[i] !== null ? i : -1
          )
          .filter((i) => i !== -1);

        setChartX(validIdx.map((i) => MONTH_LABELS[i]));
        setSeriesData({
          poids: validIdx.map((i) => aggPoids[i]),
          masse_musculaire: validIdx.map((i) => aggMuscle[i]),
          masse_grasse: validIdx.map((i) => aggGrasse[i]),
        });
      } catch (err) {
        setErrorMsg("Une erreur est survenue lors du chargement des données.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <Card className="bg-[#0B0B0E] border border-gray-700 rounded-xl">
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto mb-3"></div>
            <p className="text-gray-400">Chargement des données...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (errorMsg) {
    return (
      <Card className="bg-[#0B0B0E] border border-gray-700 rounded-xl">
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center text-red-400">
            <p className="font-medium">{errorMsg}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-[#0B0B0E] border border-gray-700 rounded-xl">
      <CardContent className="p-4 md:p-6">
        <div className="mb-4 md:mb-6">
          <h2 className="text-lg md:text-xl font-bold text-white mb-2">Évolution de votre composition corporelle</h2>
          <p className="text-gray-400 text-xs md:text-sm">Suivi de votre poids, masse musculaire et masse grasse</p>
        </div>
        
        {/* Version Desktop - Chart complet */}
        <div className="hidden md:block">
          <LineChart
            xAxis={[{ 
              scaleType: "point", 
              data: chartX, 
              label: "Mois",
              tickLabelStyle: {
                fontSize: 12,
                fill: '#9CA3AF'
              }
            }]}
            yAxis={[{ 
              label: "Kilogrammes (kg)",
              tickLabelStyle: {
                fontSize: 12,
                fill: '#9CA3AF'
              }
            }]}
            series={[
              { 
                data: seriesData.poids, 
                label: "Poids", 
                color: "#68071A", 
                curve: "linear",
                showMark: true 
              },
              { 
                data: seriesData.masse_musculaire, 
                label: "Masse Musculaire", 
                color: "#10B981", 
                curve: "linear",
                showMark: true 
              },
              { 
                data: seriesData.masse_grasse, 
                label: "Masse Grasse", 
                color: "#EF4444", 
                curve: "linear",
                showMark: true 
              },
            ]}
            grid={{ vertical: true, horizontal: true }}
            height={320}
            margin={{ top: 20, bottom: 50, left: 70, right: 20 }}
            sx={{
              '& .MuiChartsSurface-root': {
                backgroundColor: 'transparent',
              },
              ".MuiLineElement-root": { 
                strokeWidth: 3,
                strokeLinecap: 'round'
              },
              ".MuiMarkElement-root": { 
                r: 6,
                strokeWidth: 2,
                fill: '#0B0B0E'
              },
              ".MuiChartsLegend-root": {
                fontSize: '0.875rem',
              },
              ".MuiChartsLegend-series text": {
                fill: '#E5E7EB',
                fontSize: '0.875rem',
              },
              ".MuiChartsAxis-root .MuiChartsAxis-tickLabel": {
                fill: '#9CA3AF',
                fontSize: '0.75rem',
              },
              ".MuiChartsAxis-root .MuiChartsAxis-line": {
                stroke: '#374151',
              },
              ".MuiChartsAxis-root .MuiChartsAxis-tick": {
                stroke: '#374151',
              },
              ".MuiChartsAxis-root .MuiChartsAxis-label": {
                fill: '#9CA3AF',
                fontSize: '0.875rem',
              },
              ".MuiChartsGrid-root .MuiChartsGrid-line": {
                stroke: '#374151',
                strokeDasharray: '3 3',
              },
              ".MuiChartsTooltip-root": {
                fontSize: "0.875rem",
                padding: "0.75rem",
                backgroundColor: "#1F2937",
                border: "1px solid #374151",
                borderRadius: "0.5rem",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.5)",
                color: "#F9FAFB",
              },
              ".MuiChartsTooltip-root .MuiChartsTooltip-table": {
                color: "#F9FAFB",
              },
              ".MuiChartsTooltip-root .MuiChartsTooltip-mark": {
                boxShadow: "0 0 0 2px #1F2937",
              }
            }}
            slotProps={{
              legend: {
                direction: 'row',
                position: { vertical: 'top', horizontal: 'middle' },
                padding: 0,
                itemMarkWidth: 12,
                itemMarkHeight: 12,
                labelStyle: {
                  fontSize: 14,
                  fill: '#E5E7EB',
                  fontWeight: 500,
                },
              },
            }}
          />
        </div>

        {/* Version Mobile - Chart simplifié */}
        <div className="md:hidden">
          <LineChart
            xAxis={[{ 
              scaleType: "point", 
              data: chartX,
              tickLabelStyle: {
                fontSize: 10,
                fill: '#9CA3AF'
              }
            }]}
            yAxis={[{ 
              tickLabelStyle: {
                fontSize: 10,
                fill: '#9CA3AF'
              }
            }]}
            series={[
              { 
                data: seriesData.poids, 
                label: "Poids", 
                color: "#68071A", 
                curve: "linear",
                showMark: true 
              },
              { 
                data: seriesData.masse_musculaire, 
                label: "Muscle", 
                color: "#10B981", 
                curve: "linear",
                showMark: true 
              },
              { 
                data: seriesData.masse_grasse, 
                label: "Grasse", 
                color: "#EF4444", 
                curve: "linear",
                showMark: true 
              },
            ]}
            grid={{ vertical: false, horizontal: true }}
            height={250}
            margin={{ top: 10, bottom: 30, left: 40, right: 10 }}
            sx={{
              '& .MuiChartsSurface-root': {
                backgroundColor: 'transparent',
              },
              ".MuiLineElement-root": { 
                strokeWidth: 2,
                strokeLinecap: 'round'
              },
              ".MuiMarkElement-root": { 
                r: 4,
                strokeWidth: 1,
                fill: '#0B0B0E'
              },
              ".MuiChartsLegend-root": {
                fontSize: '0.75rem',
              },
              ".MuiChartsLegend-series text": {
                fill: '#E5E7EB',
                fontSize: '0.75rem',
              },
              ".MuiChartsAxis-root .MuiChartsAxis-tickLabel": {
                fill: '#9CA3AF',
                fontSize: '0.7rem',
              },
              ".MuiChartsAxis-root .MuiChartsAxis-line": {
                stroke: '#374151',
              },
              ".MuiChartsAxis-root .MuiChartsAxis-tick": {
                stroke: '#374151',
              },
              ".MuiChartsGrid-root .MuiChartsGrid-line": {
                stroke: '#374151',
                strokeDasharray: '2 2',
              },
              ".MuiChartsTooltip-root": {
                fontSize: "0.75rem",
                padding: "0.5rem",
                backgroundColor: "#1F2937",
                border: "1px solid #374151",
                borderRadius: "0.375rem",
              },
            }}
            slotProps={{
              legend: {
                direction: 'row',
                position: { vertical: 'top', horizontal: 'middle' },
                padding: 0,
                itemMarkWidth: 10,
                itemMarkHeight: 10,
                labelStyle: {
                  fontSize: 12,
                  fill: '#E5E7EB',
                  fontWeight: 500,
                },
              },
            }}
          />
        </div>

        {/* Légende des couleurs */}
        <div className="mt-4 md:mt-6 grid grid-cols-3 gap-2 md:gap-4 text-xs md:text-sm">
          <div className="flex items-center justify-center p-2 md:p-3 bg-[#68071A]/10 rounded border border-[#68071A]/30">
            <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#68071A] mr-1 md:mr-2"></div>
            <span className="text-[#68071A] font-medium text-xs md:text-sm">Poids</span>
          </div>
          <div className="flex items-center justify-center p-2 md:p-3 bg-[#10B981]/10 rounded border border-[#10B981]/30">
            <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#10B981] mr-1 md:mr-2"></div>
            <span className="text-[#10B981] font-medium text-xs md:text-sm">Muscle</span>
          </div>
          <div className="flex items-center justify-center p-2 md:p-3 bg-[#EF4444]/10 rounded border border-[#EF4444]/30">
            <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-[#EF4444] mr-1 md:mr-2"></div>
            <span className="text-[#EF4444] font-medium text-xs md:text-sm">Grasse</span>
          </div>
        </div>

        {/* Informations supplémentaires */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Données mises à jour: {new Date().toLocaleDateString('fr-FR')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}