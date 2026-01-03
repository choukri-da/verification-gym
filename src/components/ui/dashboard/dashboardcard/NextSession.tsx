"use client";

import { useEffect, useState } from "react";

interface SessionData {
  day: number;
  month: string;
  sportName: string;
}

interface NextSessionProps {
  adherentId: number;
}

export default function NextSession({ adherentId }: NextSessionProps) {
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(true);

  const mockSessions = [
    { date: "2025-11-04", sportName: "Football" },
    { date: "2025-11-07", sportName: "Boxing" },
    { date: "2025-12-01", sportName: "Tennis" },
  ];

  useEffect(() => {
    if (!adherentId) return;

    const loadNextSession = async () => {
      setLoading(true);
      await new Promise((res) => setTimeout(res, 500));

      const today = new Date();
      const next = mockSessions.find((s) => new Date(s.date) > today);

      if (!next) {
        setSession(null);
        setLoading(false);
        return;
      }

      const dateObj = new Date(next.date);
      setSession({
        day: dateObj.getDate(),
        month: dateObj.toLocaleString("fr-FR", { month: "short" }).toUpperCase(),
        sportName: next.sportName,
      });
      setLoading(false);
    };

    loadNextSession();
  }, [adherentId]);

  const getDaySuffix = (day: number) => {
    return ""; // Supprimé les suffixes anglais
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8 bg-[#0B0B0E] border border-gray-700 rounded-xl">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A]"></div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex justify-center items-center p-8 bg-[#0B0B0E] border border-gray-700 rounded-xl text-gray-400">
        Aucune session à venir.
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-[#0B0B0E] border border-gray-700 text-white p-6 rounded-xl">
      {/* Date section */}
      <div className="flex items-end gap-2 mb-4 sm:mb-0">
        <h2 className="text-6xl sm:text-7xl text-[#68071A] leading-none">{session.day}</h2>
        <div className="flex flex-col items-start leading-tight mb-1">
          <p className="text-sm text-white font-semibold">{session.month}</p>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden sm:block h-16 w-[1px] bg-gray-600 mx-4" />

      {/* Session info */}
      <div className="text-center sm:text-right">
        <p className="text-lg leading-tight">
          Prochaine <br />
          <span className="text-[#68071A] text-xl">Session</span> <br />
          <span className="text-white text-xl">{session.sportName}</span>
        </p>
      </div>
    </div>
  );
}