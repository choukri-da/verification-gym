"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type GroupSession = {
  id: number;
  date: string | null;
  starting_time: string | null;
  ending_time: string | null;
};

type Coach = {
  nom: string | null;
  prenom: string | null;
};

type Group = {
  id_group: number;
  group_name: string;
  GroupSession: GroupSession[];
  Sport_coach: {
    Coach: Coach | null;
  }[];
};

type AdherentGroupResponse = {
  nbr_sceances: number | null;
  group: Group;
};

function GroupInfoContent() {
  const router = useRouter();
  const params = useParams();
  const groupId = params?.id;
  const [loading, setLoading] = useState(true);
  const [groupData, setGroupData] = useState<AdherentGroupResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const useSupabase = process.env.NEXT_PUBLIC_USE_SUPABASE === "true";

  useEffect(() => {
    if (!groupId) {
      setError("No group ID provided.");
      setLoading(false);
      return;
    }

    async function fetchGroup() {
      if (!useSupabase) {
        // 🧩 Mock data when Supabase is disabled
        console.log("⚠️ Using mock data (Supabase disabled)");
        const mockData: AdherentGroupResponse = {
          nbr_sceances: 4,
          group: {
            id_group: 1,
            group_name: "Fitness Elite",
            GroupSession: [
              {
                id: 1,
                date: "2025-10-21",
                starting_time: "10:00:00",
                ending_time: "11:00:00",
              },
              {
                id: 2,
                date: "2025-10-25",
                starting_time: "16:00:00",
                ending_time: "17:30:00",
              },
            ],
            Sport_coach: [
              {
                Coach: { nom: "Doe", prenom: "John" },
              },
            ],
          },
        };
        setGroupData(mockData);
        setLoading(false);
        return;
      }

      // ✅ Supabase mode
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        setError("You must be logged in.");
        setLoading(false);
        return;
      }

      const { data: adherent, error: adherentError } = await supabase
        .from("Adherent")
        .select("id_adherent")
        .eq("email", user.email)
        .single();

      if (adherentError || !adherent) {
        setError("No adherent found.");
        setLoading(false);
        return;
      }

      const groupIdNum = Number(groupId);
      if (isNaN(groupIdNum)) {
        setError("Invalid group ID.");
        setLoading(false);
        return;
      }

      const { data, error: groupError } = await supabase
        .from("Adherent_group")
        .select(
          `
          nbr_sceances,
          group:Group (
            id_group,
            group_name,
            GroupSession (
              id,
              date,
              starting_time,
              ending_time
            ),
            Sport_coach (
              Coach (
                nom,
                prenom
              )
            )
          )
        `
        )
        .eq("id_adherent", adherent.id_adherent)
        .eq("id_group", groupIdNum)
        .maybeSingle();

      if (groupError || !data || !data.group) {
        setError("No group data found for this ID.");
        setLoading(false);
        return;
      }

      setGroupData({
        nbr_sceances: data.nbr_sceances,
        group: data.group as unknown as Group,
      });

      setLoading(false);
    }

    fetchGroup();
  }, [groupId, useSupabase]);

  // 💬 Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black font-sans">
        <p className="text-yellow-400 text-xl font-semibold animate-pulse">
          Loading your group...
        </p>
      </div>
    );
  }

  // ⚠️ Error state
  if (error || !groupData || !groupData.group) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-yellow-400 font-semibold font-sans">
        {error || "No group data available."}
      </div>
    );
  }

  // ✅ Success state
  const { group, nbr_sceances } = groupData;

  return (
    <div className="min-h-screen bg-black text-yellow-400 p-8 font-sans">
      <h1 className="text-3xl font-bold mb-4">{group.group_name}</h1>
      <p className="mb-6">Number of sessions completed: {nbr_sceances ?? 0}</p>

      <h2 className="text-2xl font-semibold mb-2">Coach</h2>
      {group.Sport_coach[0]?.Coach ? (
        <p>
          {group.Sport_coach[0].Coach.prenom} {group.Sport_coach[0].Coach.nom}
        </p>
      ) : (
        <p>No coach assigned</p>
      )}

      <h2 className="text-2xl font-semibold mt-6 mb-2">Upcoming Sessions</h2>
      <ul className="space-y-2">
        {group.GroupSession.map((session) => (
          <li key={session.id} className="border border-yellow-600 p-4 rounded-lg">
            <p>Date: {session.date || "N/A"}</p>
            <p>
              Time: {session.starting_time} - {session.ending_time}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GroupInfoContent;
