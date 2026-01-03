"use client";

import { useState } from "react";

import { format } from "date-fns";

interface BookInbodyProps {
  adherentId: number;
}

export default function BookInbody({ adherentId }: BookInbodyProps) {
  const [dateTime, setDateTime] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!dateTime) {
      setMessage("Veuillez sélectionner une date et une heure.");
      return;
    }

    setLoading(true);
    setMessage(null);

    const timestamp = new Date(dateTime);

    const { error } = await supabase
      .from("Adherent")
      .update({ next_adherent_inbody_rdv: timestamp.toISOString() })
      .eq("id_adherent", adherentId);

    if (error) {
      setMessage("Erreur lors de la réservation : " + error.message);
    } else {
      setMessage("Rendez-vous InBody réservé pour le " + format(timestamp, "PPpp"));
    }

    setLoading(false);
  };

  return (
    <div className="bg-[#0B0B0E] p-6">
      <h2 className="text-xl font-semibold text-white mb-4">Réserver un Test InBody</h2>

      <input
        type="datetime-local"
        value={dateTime}
        onChange={(e) => setDateTime(e.target.value)}
        className="w-full bg-gray-800 border border-gray-600 text-white rounded-lg p-3 mb-4 focus:outline-none focus:border-[#68071A] transition-colors"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-[#68071A] text-white py-3 px-4 rounded-lg w-full font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Réservation..." : "Réserver maintenant"}
      </button>

      {message && (
        <p className="text-sm text-center mt-3 text-gray-300">{message}</p>
      )}
    </div>
  );
}