"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

interface Group {
  id_group: number;
  group_name: string;
}

interface SportWithGroups {
  id_sport: number;
  Name: string;
  groups: Group[];
}

export default function ManageSportsAndGroups() {
  const [sports, setSports] = useState<SportWithGroups[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSports = async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from("Sport")
      .select("id_sport, Name, Group(id_group, group_name)")
      .order("id_sport", { ascending: true });

    if (error) {
      setError("Échec du chargement des sports.");
    } else {
      const parsed: SportWithGroups[] = (data || []).map((sport) => ({
        id_sport: sport.id_sport,
        Name: sport.Name,
        groups: sport.Group ?? [],
      }));
      setSports(parsed);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchSports();
  }, []);

  const updateSportName = async (id_sport: number, newName: string) => {
    const { error } = await supabase
      .from("Sport")
      .update({ Name: newName })
      .eq("id_sport", id_sport);

    if (!error) fetchSports();
  };

  const updateGroupName = async (id_group: number, newName: string) => {
    const { error } = await supabase
      .from("Group")
      .update({ group_name: newName })
      .eq("id_group", id_group);

    if (!error) fetchSports();
  };

  const deleteSport = async (id_sport: number) => {
    await supabase.from("Group").delete().eq("id_sport", id_sport);
    await supabase.from("Sport").delete().eq("id_sport", id_sport);
    fetchSports();
  };

  const deleteGroup = async (id_group: number) => {
    await supabase.from("Group").delete().eq("id_group", id_group);
    fetchSports();
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto"></div>
        <p className="text-gray-400 mt-2">Chargement des sports...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-semibold text-white mb-6">Gérer les Sports & Groupes</h2>

      {sports.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-white/10 rounded-lg">
          <p className="text-gray-400">Aucun sport trouvé</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sports.map((sport) => (
            <div key={sport.id_sport} className="bg-[#1A1A1E] border border-white/10 rounded-lg p-4 hover:border-white/20 transition-colors">
              {/* Sport Header */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-3">
                <input
                  type="text"
                  defaultValue={sport.Name}
                  className="text-lg font-semibold text-white bg-transparent border border-white/10 rounded-lg p-2 focus:outline-none focus:border-[#68071A] transition-colors flex-1"
                  onBlur={(e) => updateSportName(sport.id_sport, e.target.value.trim())}
                />
                <button
                  onClick={() => deleteSport(sport.id_sport)}
                  className="bg-red-500/20 text-red-400 hover:bg-red-500/30 px-3 py-2 rounded-lg text-sm transition-colors border border-red-500/30"
                >
                  Supprimer le Sport
                </button>
              </div>

              {/* Groups List */}
              <div className="ml-2 space-y-2">
                <h3 className="text-sm font-medium text-gray-300 mb-2">Groupes :</h3>
                {sport.groups.map((group) => (
                  <div key={group.id_group} className="flex gap-2 items-center">
                    <input
                      type="text"
                      defaultValue={group.group_name}
                      className="bg-[#2A2A2E] border border-white/10 text-white rounded-lg p-2 focus:outline-none focus:border-[#68071A] transition-colors flex-1"
                      onBlur={(e) =>
                        updateGroupName(group.id_group, e.target.value.trim())
                      }
                    />
                    <button
                      onClick={() => deleteGroup(group.id_group)}
                      className="text-red-400 hover:text-red-300 transition-colors p-2"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {sport.groups.length === 0 && (
                  <p className="text-gray-500 text-sm italic ml-2">Aucun groupe pour ce sport</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Statistics */}
      {sports.length > 0 && (
        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="text-gray-400 text-sm">
            {sports.length} sport(s) - {sports.reduce((acc, sport) => acc + sport.groups.length, 0)} groupe(s) total
          </p>
        </div>
      )}
    </div>
  );
}