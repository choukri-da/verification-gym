'use client';

import Typography from '@mui/joy/Typography';
import CircularProgress from '@mui/joy/CircularProgress';
import * as React from 'react';
import Stack from '@mui/joy/Stack';
import { useCountUp } from 'use-count-up';
import { Card, CardContent } from '@/components/ui/card';

export default function CircularProgressCountUp() {
  const [score, setScore] = React.useState<number>(0);

  React.useEffect(() => {
    const fetchLatestInBodyScore = async () => {
      try {
        // ---- MOCK VALUE INSTEAD ----
        const mockScore = 82;
        setScore(mockScore);
      } catch (err) {
        console.error('Error (mock mode):', err);
      }
    };

    fetchLatestInBodyScore();
  }, []);

  const { value } = useCountUp({
    isCounting: true,
    duration: 1,
    start: 0,
    end: score,
  });

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10B981'; // Vert pour bon score
    if (score >= 60) return '#F59E0B'; // Orange pour score moyen
    return '#EF4444'; // Rouge pour faible score
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Bon';
    return 'À améliorer';
  };

  return (
    <Card className="bg-gradient-to-br from-[#0B0B0E] to-[#16161A] border border-gray-700/20 shadow-xl rounded-2xl hover:border-gray-700/0 transition-all h-full">
      <CardContent className="p-6 h-full flex flex-col">
        {/* En-tête */}
        <div className="text-center mb-6">
          <h3 className="text-xl font-bold italic text-white mb-2">
            Score InBody
          </h3>
          <p className="text-gray-400 text-sm">
            Dernière évaluation
          </p>
        </div>

        {/* Progress Circle */}
        <div className="flex-1 flex items-center justify-center">
          <Stack
            spacing={2}
            sx={{
              alignItems: 'center',
              '--CircularProgress-size': '140px',
            }}
          >
            <CircularProgress
              determinate
              value={value as number}
              thickness={4}
              sx={{
                '--CircularProgress-progressColor': getScoreColor(Number(value)),
                '--CircularProgress-trackColor': 'rgba(255,255,255,0.1)',
              }}
            >
              <div className="text-center">
                <Typography 
                  level="h3" 
                  sx={{ 
                    color: 'white', 
                    fontWeight: 'bold',
                    fontSize: '1.5rem'
                  }}
                >
                  {Math.round(Number(value) ?? 0)}
                </Typography>
                <Typography 
                  level="body-sm" 
                  sx={{ 
                    color: 'gray.400',
                    fontSize: '0.75rem'
                  }}
                >
                  / 100
                </Typography>
              </div>
            </CircularProgress>
          </Stack>
        </div>

        {/* Évaluation du score */}
        <div className="text-center mt-4">
          <div 
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium"
            style={{
              backgroundColor: `${getScoreColor(Number(value))}20`,
              color: getScoreColor(Number(value)),
              border: `1px solid ${getScoreColor(Number(value))}40`
            }}
          >
            <div 
              className="w-2 h-2 rounded-full mr-2"
              style={{ backgroundColor: getScoreColor(Number(value)) }}
            />
            {getScoreLabel(Number(value))}
          </div>
        </div>

        {/* Légende */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Mis à jour: {new Date().toLocaleDateString('fr-FR')}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}