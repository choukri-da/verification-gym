"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import DashboardSportCard from "@/components/ui/dashboard/dashboardcard/DashboardSportcard";
import NextSession from "@/components/ui/dashboard/dashboardcard/NextSession";
import WeekSessions from "@/components/ui/dashboard/dashboardcard/WeeksSessions";
import RegisterToSport from "@/components/ui/dashboard/dashboardcard/RegisterToSport";

interface SportData {
  Name: string;
  source: "individual" | "collective";
  groupId?: number;
  remainingSessions?: number | null;
}

export default function Dashboard() {
  const [sports, setSports] = useState<SportData[]>([]);
  const [adherentId, setAdherentId] = useState<number | null>(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockSports: SportData[] = [
      {
        Name: "Football",
        source: "collective",
        groupId: 1,
        remainingSessions: 8,
      },
      { Name: "Boxing", source: "individual", remainingSessions: 5 },
      { Name: "tennis", source: "individual", remainingSessions: 5 },
      {
        Name: "Gym",
        source: "collective",
        groupId: 2,
        remainingSessions: null,
      },
    ];

    setTimeout(() => {
      setSports(mockSports);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#0B0B0E] text-gray-300">
        <p className="text-lg font-medium animate-pulse">
          Loading dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col xl:flex-row justify-between gap-8 mt-6 px-4 sm:px-6 lg:px-12 bg-[#0B0B0E] min-h-screen text-gray-200">
      {/* LEFT SECTION */}
      <div className="flex-1 flex flex-col gap-8">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-wide text-white text-center sm:text-left">
          Your Sports
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sports.map((item, idx) => {
            const sessionsDisplay =
              item.remainingSessions !== null &&
              item.remainingSessions !== undefined
                ? item.remainingSessions
                : "N/A";

            const card = (
              <DashboardSportCard
                sport={item.Name}
                sessions={String(sessionsDisplay)}
                period="left"
                hasIncreased={false}
                backgroundImage={`/pictures/Dashboard/Sports/${item.Name}.png`}
              />
            );

            if (item.source === "collective" && item.groupId) {
              return (
                <Link
                  key={idx}
                  href={`/dashboard/Athelete/group/${item.groupId}`}
                >
                  {card}
                </Link>
              );
            }

            return (
              <Link
                key={idx}
                href={`/dashboard/sports/${encodeURIComponent(item.Name)}`}
              >
                {card}
              </Link>
            );
          })}
        </div>

        <div className="mt-4 w-full">
          <RegisterToSport userId={adherentId ?? 0} />
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-full lg:w-[360px] flex-shrink-0 flex flex-col gap-6">
        <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl sm: shadow-xl">
          <NextSession adherentId={adherentId ?? 0} />
        </div>

        <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl sm: shadow-xl">
          <WeekSessions adherentId={adherentId ?? 0} />
        </div>
      </div>
    </div>
  );
}
