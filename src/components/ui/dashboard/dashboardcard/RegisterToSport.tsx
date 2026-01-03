"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

type SportOption = {
  id_sport: number;
  Name: string;
  price: number;
  nbr_sceances: number;
  groups: {
    id_group: number;
    group_name: string;
    sessions: { date: string; starting_time: string }[];
    coach: { prenom: string; nom: string } | null;
  }[];
};

export default function RegisterToSport({ userId }: { userId: number }) {
  const [sports, setSports] = useState<SportOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const fetchAvailableSports = async () => {
      await new Promise((r) => setTimeout(r, 400));

      const mockData: SportOption[] = [
        {
          id_sport: 1,
          Name: "Football",
          price: 2500,
          nbr_sceances: 12,
          groups: [
            {
              id_group: 101,
              group_name: "Beginner Team",
              sessions: [
                { date: "2025-10-20", starting_time: "10:00" },
                { date: "2025-10-22", starting_time: "14:00" },
              ],
              coach: { prenom: "Ahmed", nom: "Belkacem" },
            },
          ],
        },
        {
          id_sport: 2,
          Name: "Swimming",
          price: 3000,
          nbr_sceances: 8,
          groups: [
            {
              id_group: 201,
              group_name: "Intermediate",
              sessions: [{ date: "2025-10-23", starting_time: "11:30" }],
              coach: { prenom: "Lina", nom: "Bendib" },
            },
          ],
        },
      ];
      setSports(mockData);
    };

    fetchAvailableSports();
  }, [isOpen]);

  const handleRegister = async (id_group: number, id_sport: number) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    alert("✅ Successfully registered (mock mode)");
    setLoading(false);
  };

  return (
    <div className="mt-6">
      {/* Bouton principal */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-[#68071A] text-white px-6 py-3 rounded-xl font-semibold tracking-wide
                   hover:bg-[#7F1225] focus:ring-2 focus:ring-[#68071A]/50 transition-colors duration-300"
      >
        Register to a New Sport
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="relative bg-[#0E0E10] text-white w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 rounded-2xl border border-gray-700/30">
            
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#68071A] text-3xl font-bold transition-colors duration-300"
            >
              ×
            </button>

            {/* Titre */}
            <h1 className="text-3xl font-bold italic text-center mb-8 text-white">
              Register to a New Sport
            </h1>

            <div className="space-y-8">
              {sports.map((sport) => (
                <div
                  key={sport.id_sport}
                  className="p-6 rounded-xl bg-[#151517] border border-gray-700/20 transition-colors duration-300 hover:bg-[#1A1A1C]"
                >
                  {/* Nom sport */}
                  <h2 className="text-2xl font-semibold mb-2 text-white italic">
                    {sport.Name}
                  </h2>

                  {/* Infos sport */}
                  <p className="text-gray-300 mb-4">
                    <span className="font-medium text-white">Price:</span> DZD{" "}
                    {sport.price.toFixed(2)} <br />
                    <span className="font-medium text-white">Number of sessions:</span>{" "}
                    {sport.nbr_sceances}
                  </p>

                  {/* Groupes */}
                  {sport.groups.map((group) => (
                    <div
                      key={group.id_group}
                      className="border border-gray-700/20 bg-[#1a1a1c] p-4 rounded-lg mb-4 transition-colors duration-300 hover:bg-[#222225]"
                    >
                      <p className="text-white">
                        <span className="font-semibold text-[#68071A]">Group:</span>{" "}
                        {group.group_name}
                      </p>
                      <p className="text-gray-300">
                        <span className="font-semibold text-[#68071A]">Coach:</span>{" "}
                        {group.coach ? `${group.coach.prenom} ${group.coach.nom}` : "N/A"}
                      </p>

                      <div className="mt-2">
                        <p className="font-medium text-[#68071A]">Sessions:</p>
                        <ul className="list-disc list-inside ml-4 text-gray-300">
                          {group.sessions.map((session, i) => (
                            <li key={i}>
                              {session.date} at {session.starting_time}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Bouton inscription */}
                      <button
                        onClick={() => handleRegister(group.id_group, sport.id_sport)}
                        disabled={loading}
                        className="mt-4 bg-[#68071A] text-white px-5 py-2 rounded-lg font-semibold
                                   hover:bg-[#7F1225] focus:ring-2 focus:ring-[#68071A]/40 transition-colors duration-300"
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" /> Registering...
                          </span>
                        ) : (
                          "Register to this group"
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
