"use client";

import CircularProgress from "@/components/ui/dashboard/dashboardcard/CircularProgress";
import Statistics from "@/components/ui/dashboard/dashboardcard/Statistics";
import AtheleteInbodyrecords from "@/components/ui/dashboard/dashboardcard/AtheleteInbodyrecords";
import BodyChart from "@/components/ui/dashboard/dashboardcard/BodyChart";

export default function Performance() {
  return (
    <div className="w-full min-h-screen p-6 bg-[#0B0B0E] text-white">
      {/* Titre principal */}
      <h1 className="text-3xl font-extrabold mb-8">
        🏋️‍♂️ Athlete Performance Dashboard
      </h1>

      {/* Top Row: Statistics + Charts */}
      <div className="flex flex-col gap-6 mb-10">
        {/* Statistics Cards */}
        <div className="w-full lg:w-2/3">
          <Statistics />
        </div>
      </div>

      {/* InBody Records Section */}
      <div className="bg-[#151517] p-6 rounded-2xl border border-gray-700/20 w-full">
        <h2 className="text-xl font-bold mb-4 ">📊 Latest InBody Records</h2>
        <div className="flex flex-col xl:flex-row gap-6">
          {/* Circular Progress - Score InBody */}
          <div className="w-full xl:w-1/3">
            <div className="h-full">
              <CircularProgress />
            </div>
          </div>

          {/* Body Chart - Composition Corporelle */}
          <div className="w-full xl:w-2/3">
            <div className="h-full">
              <BodyChart />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
