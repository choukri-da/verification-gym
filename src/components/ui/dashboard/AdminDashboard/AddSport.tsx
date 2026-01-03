"use client";

import { useState } from "react";

export default function AddSportWithGroupForm() {
  const [sportName, setSportName] = useState("");
  const [sportType, setSportType] = useState("individuel");
  const [groups, setGroups] = useState([{ name: "", location: "", time: "", coach: "" }]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGroupChange = (index: number, field: string, value: string) => {
    const newGroups = [...groups];
    newGroups[index] = { ...newGroups[index], [field]: value };
    setGroups(newGroups);
  };

  const addGroupField = () => {
    setGroups([...groups, { name: "", location: "", time: "", coach: "" }]);
  };

  const removeGroupField = (index: number) => {
    const newGroups = groups.filter((_, i) => i !== index);
    setGroups(newGroups);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (!sportName.trim()) {
      setError("Le nom du sport est requis.");
      setLoading(false);
      return;
    }

    const nonEmptyGroups = groups
      .map((g) => ({
        name: g.name.trim(),
        location: g.location.trim(),
        time: g.time.trim(),
        coach: g.coach.trim(),
      }))
      .filter((g) => g.name !== "");

    if (nonEmptyGroups.length === 0) {
      setError("Veuillez ajouter au moins un groupe.");
      setLoading(false);
      return;
    }

    // Validation des groupes
    for (const group of nonEmptyGroups) {
      if (!group.location) {
        setError("Veuillez renseigner le lieu pour tous les groupes.");
        setLoading(false);
        return;
      }
      if (!group.time) {
        setError("Veuillez renseigner l'heure pour tous les groupes.");
        setLoading(false);
        return;
      }
      if (!group.coach) {
        setError("Veuillez renseigner le coach pour tous les groupes.");
        setLoading(false);
        return;
      }
    }

    const { data: sportData, error: sportError } = await supabase
      .from("Sport")
      .insert([{ 
        Name: sportName.trim(),
        Type: sportType 
      }])
      .select("id_sport")
      .single();

    if (sportError || !sportData) {
      setError(sportError?.message || "Échec de l'ajout du sport.");
      setLoading(false);
      return;
    }

    const { id_sport } = sportData;

    const groupInserts = nonEmptyGroups.map((group) => ({
      group_name: group.name,
      location: group.location,
      schedule: group.time,
      coach_name: group.coach,
      id_sport,
    }));

    const { error: groupError } = await supabase
      .from("Group")
      .insert(groupInserts);

    if (groupError) {
      setError(groupError.message);
    } else {
      setSuccess(`Sport "${sportName}" (${sportType}) avec ${nonEmptyGroups.length} groupe(s) ajouté(s).`);
      setSportName("");
      setSportType("individuel");
      setGroups([{ name: "", location: "", time: "", coach: "" }]);
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl shadow-xl p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Ajouter un Sport & Groupes</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Sport Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Nom du Sport
          </label>
          <input
            type="text"
            value={sportName}
            onChange={(e) => setSportName(e.target.value)}
            placeholder="Entrez le nom du sport"
            className="w-full bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-3 focus:outline-none focus:border-[#68071A] transition-colors placeholder-gray-500"
          />
        </div>

        {/* Sport Type */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Type de Sport
          </label>
          <select
            value={sportType}
            onChange={(e) => setSportType(e.target.value)}
            className="w-full bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-3 focus:outline-none focus:border-[#68071A] transition-colors"
          >
            <option value="individuel">Individuel</option>
            <option value="collectif">Collectif</option>
            <option value="mixte">Mixte</option>
          </select>
        </div>

        {/* Groups Section */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">
            Groupes
          </label>
          
          {groups.map((group, index) => (
            <div key={index} className="bg-[#1A1A1E]/50 border border-white/5 rounded-lg p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-medium text-gray-300">Groupe {index + 1}</h4>
                {groups.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeGroupField(index)}
                    className="text-red-400 hover:text-red-300 transition-colors p-1"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Group Name */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Nom du groupe</label>
                  <input
                    type="text"
                    value={group.name}
                    onChange={(e) => handleGroupChange(index, "name", e.target.value)}
                    placeholder="Nom du groupe"
                    className="w-full bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-2 text-sm focus:outline-none focus:border-[#68071A] transition-colors placeholder-gray-500"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Lieu</label>
                  <input
                    type="text"
                    value={group.location}
                    onChange={(e) => handleGroupChange(index, "location", e.target.value)}
                    placeholder="Lieu de pratique"
                    className="w-full bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-2 text-sm focus:outline-none focus:border-[#68071A] transition-colors placeholder-gray-500"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Horaire</label>
                  <input
                    type="text"
                    value={group.time}
                    onChange={(e) => handleGroupChange(index, "time", e.target.value)}
                    placeholder="Ex: Lundi 18h-20h"
                    className="w-full bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-2 text-sm focus:outline-none focus:border-[#68071A] transition-colors placeholder-gray-500"
                  />
                </div>

                {/* Coach */}
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Coach</label>
                  <input
                    type="text"
                    value={group.coach}
                    onChange={(e) => handleGroupChange(index, "coach", e.target.value)}
                    placeholder="Nom du coach"
                    className="w-full bg-[#1A1A1E] border border-white/10 text-white rounded-lg p-2 text-sm focus:outline-none focus:border-[#68071A] transition-colors placeholder-gray-500"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addGroupField}
            className="w-full border-2 border-dashed border-white/20 hover:border-[#68071A] text-[#68071A] hover:text-[#68071A]/80 py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span>+</span>
            <span>Ajouter un autre groupe</span>
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#68071A] hover:bg-[#68071A]/80 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Ajout en cours...</span>
            </>
          ) : (
            "Ajouter le Sport & Groupes"
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}
      
      {/* Success Message */}
      {success && (
        <div className="mt-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
          <p className="text-green-400 text-sm">{success}</p>
        </div>
      )}
    </div>
  );
}