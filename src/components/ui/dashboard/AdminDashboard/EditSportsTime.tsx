"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import dayjs from "dayjs";

interface GroupSession {
  id: number;
  date: string | null;
  starting_time: string | null;
  ending_time: string | null;
  id_group: number | null;
  group_name?: string;
}

export default function ManageGroupSessions() {
  const [sessions, setSessions] = useState<GroupSession[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<Partial<GroupSession>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  async function fetchSessions() {
    setLoading(true);
    const { data, error } = await supabase
      .from("GroupSession")
      .select(`
        id,
        date,
        starting_time,
        ending_time,
        id_group,
        Group (
          id_group,
          group_name
        )
      `)
      .order("date", { ascending: true });

    if (error) {
      console.error("Error fetching sessions:", error);
      setLoading(false);
      return;
    }

    const sessionsData = (data ?? []).map((session) => ({
      id: session.id,
      date: session.date,
      starting_time: session.starting_time,
      ending_time: session.ending_time,
      id_group: session.id_group,
      group_name:
        Array.isArray(session.Group) && session.Group.length > 0 && session.Group[0].group_name
          ? session.Group[0].group_name
          : "Aucun groupe",
    }));

    setSessions(sessionsData);
    setLoading(false);
  }

  function startEdit(session: GroupSession) {
    setEditingId(session.id);
    setForm({
      date: session.date ? dayjs(session.date).format("YYYY-MM-DD") : "",
      starting_time: session.starting_time
        ? dayjs(session.starting_time).format("HH:mm")
        : "",
      ending_time: session.ending_time
        ? dayjs(session.ending_time).format("HH:mm")
        : "",
    });
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function saveEdit(sessionId: number) {
    const dateISO = form.date ? new Date(form.date).toISOString() : null;

    const parseTime = (timeStr: string | undefined) => {
      if (!timeStr) return null;
      return new Date(`1970-01-01T${timeStr}:00Z`).toISOString();
    };

    const { error } = await supabase
      .from("GroupSession")
      .update({
        date: dateISO,
        starting_time: parseTime(form.starting_time ?? undefined),
        ending_time: parseTime(form.ending_time ?? undefined),
      })
      .eq("id", sessionId);

    if (error) {
      console.error("Error updating session:", error);
      alert("Échec de la mise à jour de la session");
    } else {
      setEditingId(null);
      fetchSessions();
    }
  }

  async function deleteSession(sessionId: number) {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette session ?")) return;

    const { error } = await supabase
      .from("GroupSession")
      .delete()
      .eq("id", sessionId);

    if (error) {
      console.error("Error deleting session:", error);
      alert("Échec de la suppression de la session");
    } else {
      if (editingId === sessionId) setEditingId(null);
      fetchSessions();
    }
  }

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto"></div>
        <p className="text-gray-400 mt-2">Chargement des sessions...</p>
      </div>
    );
  }

  return (
    <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-semibold text-white mb-6">Gérer les Sessions de Groupe</h2>
      
      {sessions.length === 0 ? (
        <div className="text-center py-8 border-2 border-dashed border-white/10 rounded-lg">
          <p className="text-gray-400">Aucune session de groupe trouvée</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-3 text-gray-300 font-medium">Groupe</th>
                <th className="text-left p-3 text-gray-300 font-medium">Date</th>
                <th className="text-left p-3 text-gray-300 font-medium">Heure de début</th>
                <th className="text-left p-3 text-gray-300 font-medium">Heure de fin</th>
                <th className="text-left p-3 text-gray-300 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session) => (
                <tr key={session.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="p-3 text-white">{session.group_name}</td>

                  <td className="p-3">
                    {editingId === session.id ? (
                      <input
                        type="date"
                        name="date"
                        value={form.date || ""}
                        onChange={handleChange}
                        className="bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-2 focus:outline-none focus:border-[#68071A] transition-colors w-full"
                      />
                    ) : session.date ? (
                      <span className="text-white">{dayjs(session.date).format("DD/MM/YYYY")}</span>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>

                  <td className="p-3">
                    {editingId === session.id ? (
                      <input
                        type="time"
                        name="starting_time"
                        value={form.starting_time || ""}
                        onChange={handleChange}
                        className="bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-2 focus:outline-none focus:border-[#68071A] transition-colors w-full"
                      />
                    ) : session.starting_time ? (
                      <span className="text-white">{dayjs(session.starting_time).format("HH:mm")}</span>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>

                  <td className="p-3">
                    {editingId === session.id ? (
                      <input
                        type="time"
                        name="ending_time"
                        value={form.ending_time || ""}
                        onChange={handleChange}
                        className="bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-2 focus:outline-none focus:border-[#68071A] transition-colors w-full"
                      />
                    ) : session.ending_time ? (
                      <span className="text-white">{dayjs(session.ending_time).format("HH:mm")}</span>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      {editingId === session.id ? (
                        <>
                          <button
                            onClick={() => saveEdit(session.id)}
                            className="bg-green-500/20 text-green-400 hover:bg-green-500/30 px-3 py-1 rounded-lg text-sm transition-colors border border-green-500/30"
                          >
                            Sauvegarder
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 px-3 py-1 rounded-lg text-sm transition-colors border border-gray-500/30"
                          >
                            Annuler
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => startEdit(session)}
                            className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 px-3 py-1 rounded-lg text-sm transition-colors border border-blue-500/30"
                          >
                            Modifier
                          </button>
                          <button
                            onClick={() => deleteSession(session.id)}
                            className="bg-red-500/20 text-red-400 hover:bg-red-500/30 px-3 py-1 rounded-lg text-sm transition-colors border border-red-500/30"
                          >
                            Supprimer
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Statistics */}
      {sessions.length > 0 && (
        <div className="mt-6 pt-4 border-t border-white/10">
          <p className="text-gray-400 text-sm">
            {sessions.length} session(s) de groupe au total
          </p>
        </div>
      )}
    </div>
  );
}