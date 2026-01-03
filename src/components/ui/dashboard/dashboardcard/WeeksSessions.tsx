'use client';

import { useEffect, useState } from 'react';
import { addDays, format } from 'date-fns';

interface Session {
  name: string;
  date: string;
  day: string;
  time: string;
}

interface WeekSessionsProps {
  adherentId?: number | null;
}

export default function WeekSessions({ adherentId }: WeekSessionsProps) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchWeekSessions() {
      if (!adherentId) {
        setSessions([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      // Simulation API
      setTimeout(() => {
        const today = new Date();
        const mockSessions: Session[] = [
          {
            name: 'Football Groupe A',
            date: format(today, 'yyyy-MM-dd'),
            day: format(today, 'EEEE', { locale: frLocale }),
            time: '17:00',
          },
          {
            name: 'Basketball Groupe B',
            date: format(addDays(today, 2), 'yyyy-MM-dd'),
            day: format(addDays(today, 2), 'EEEE', { locale: frLocale }),
            time: '15:30',
          },
          {
            name: 'Natation Groupe C',
            date: format(addDays(today, 4), 'yyyy-MM-dd'),
            day: format(addDays(today, 4), 'EEEE', { locale: frLocale }),
            time: '10:00',
          },
        ];

        setSessions(mockSessions);
        setLoading(false);
      }, 800);
    }

    fetchWeekSessions();
  }, [adherentId]);

  // Helper pour formater les jours en français
  const formatFrenchDay = (day: string) => {
    const daysMap: { [key: string]: string } = {
      'Monday': 'Lundi',
      'Tuesday': 'Mardi',
      'Wednesday': 'Mercredi',
      'Thursday': 'Jeudi',
      'Friday': 'Vendredi',
      'Saturday': 'Samedi',
      'Sunday': 'Dimanche'
    };
    return daysMap[day] || day;
  };

  if (loading) {
    return (
      <div className="flex flex-col w-full bg-[#0B0B0E] border border-gray-700 text-white p-6 rounded-xl">
        <h2 className="text-xl font-bold text-white mb-4">
          Sessions de la Semaine
        </h2>
        <div className="flex justify-center items-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#68071A]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full bg-[#0B0B0E] border border-gray-700 text-white p-6 rounded-xl">
      <h2 className="text-xl font-bold text-white mb-4">
        Sessions de la Semaine
      </h2>

      {sessions.length ? (
        <div className="space-y-4">
          {sessions.map((session, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center p-3 bg-gray-800/30 rounded-lg border border-gray-600"
            >
              <div className="flex-1">
                <p className="text-base font-semibold text-white">{session.name}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {formatFrenchDay(session.day)}, {new Date(session.date).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <span className="text-sm bg-[#68071A] text-white px-3 py-1 rounded font-medium">
                {session.time}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-gray-400">
          Aucune session programmée cette semaine.
        </div>
      )}

      {/* Résumé */}
      {sessions.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-600">
          <p className="text-xs text-gray-500 text-center">
            {sessions.length} session(s) cette semaine
          </p>
        </div>
      )}
    </div>
  );
}

// Helper pour les locales françaises (simplifié)
const frLocale = {
  code: 'fr',
  formatDistance: () => '',
  formatRelative: () => '',
  localize: {
    day: (n: number) => ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'][n],
    month: (n: number) => ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'][n]
  },
  formatLong: {
    date: () => '',
    time: () => '',
    dateTime: () => ''
  }
} as any;