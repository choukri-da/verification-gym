import { useEffect, useState } from "react";
import UserEvent from "./UserEvent";

interface Meeting {
  name: string;
  prenom: string;
  date: string;
  time: string;
  rawDate: Date;
}

export default function UpcomingMeetings() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMeetings() {
      setLoading(true);
      
      // Mock data pour la démo
      const mockMeetings: Meeting[] = [
        {
          name: "Doe",
          prenom: "John",
          date: new Date().toLocaleDateString('fr-FR'),
          time: "14:30",
          rawDate: new Date()
        },
        {
          name: "Smith",
          prenom: "Anna",
          date: new Date(Date.now() + 86400000).toLocaleDateString('fr-FR'),
          time: "10:00",
          rawDate: new Date(Date.now() + 86400000)
        },
        {
          name: "Martin",
          prenom: "Pierre",
          date: new Date(Date.now() + 172800000).toLocaleDateString('fr-FR'),
          time: "16:15",
          rawDate: new Date(Date.now() + 172800000)
        }
      ];

      // Simuler un délai de chargement
      setTimeout(() => {
        setMeetings(mockMeetings);
        setLoading(false);
      }, 800);
    }

    fetchMeetings();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto mb-3"></div>
          <p className="text-gray-400">Chargement des rendez-vous...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {meetings.length > 0 ? (
        <div className="space-y-3">
          {meetings.map((meeting, idx) => (
            <UserEvent
              key={idx}
              name={meeting.name}
              prenom={meeting.prenom}
              date={meeting.date}
              time={meeting.time}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          Aucun rendez-vous à venir.
        </div>
      )}

      {/* Résumé */}
      {meetings.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-700">
          <p className="text-sm text-gray-500 text-center">
            {meetings.length} rendez-vous programmé(s)
          </p>
        </div>
      )}
    </div>
  );
}