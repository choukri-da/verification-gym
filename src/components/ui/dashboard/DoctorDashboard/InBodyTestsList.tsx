"use client";

import { useState, useEffect } from "react";

interface InBodyTest {
  id_inbody: number;
  poids: number;
  masse_musculaire: number;
  masse_grasse: number;
  score: number;
  date: string;
}

export default function InBodyTestsList({ adherentId }: { adherentId: number }) {
  const [inBodyTests, setInBodyTests] = useState<InBodyTest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInBodyTests = async () => {
      setLoading(true);

      // Simulate async fetch delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock data (you can replace this with any API or local data later)
      const mockData: InBodyTest[] = [
        {
          id_inbody: 1,
          poids: 72,
          masse_musculaire: 35,
          masse_grasse: 12,
          score: 88,
          date: "2025-10-10",
        },
        {
          id_inbody: 2,
          poids: 73,
          masse_musculaire: 36,
          masse_grasse: 11,
          score: 91,
          date: "2025-09-15",
        },
      ];

      // Filter by adherentId (optional, kept for structure consistency)
      const filteredData = mockData.filter(() => true);

      setInBodyTests(filteredData);
      setLoading(false);
    };

    if (adherentId) fetchInBodyTests();
  }, [adherentId]);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4 text-center">My InBody Tests</h2>

      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : inBodyTests.length === 0 ? (
        <p className="text-center text-gray-500">No InBody tests found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {inBodyTests.map((test) => (
            <div key={test.id_inbody} className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-bold text-lg mb-2">
                Date: {new Date(test.date).toLocaleDateString()}
              </h3>
              <p><strong>Weight:</strong> {test.poids} kg</p>
              <p><strong>Muscle Mass:</strong> {test.masse_musculaire} kg</p>
              <p><strong>Fat Mass:</strong> {test.masse_grasse} kg</p>
              <p><strong>Score:</strong> {test.score}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
