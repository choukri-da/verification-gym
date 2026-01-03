'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdherentManager() {
  const [adherents, setAdherents] = useState<any[]>([]);
  const [filterType, setFilterType] = useState<'nom' | 'prenom' | 'sport'>('nom');
  const [filterValue, setFilterValue] = useState('');
  const [sports, setSports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSports();
    fetchAdherents();
  }, []);

  const fetchSports = async () => {
    const { data } = await supabase.from('Sport').select('id_sport, Name');
    setSports(data || []);
  };

  const fetchAdherents = async () => {
    setLoading(true);
    let query = supabase.from('Adherent').select(`
      *,
      Adherent_sport (
        Sport (
          id_sport,
          Name
        )
      )
    `);

    const { data, error } = await query;
    if (!error) setAdherents(data || []);
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    const confirmed = confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?');
    if (!confirmed) return;

    await supabase.from('Adherent').delete().eq('id_adherent', id);
    fetchAdherents();
  };

  const filteredAdherents = adherents.filter((user) => {
    const value = filterValue.toLowerCase();
    if (filterType === 'nom') return user.nom.toLowerCase().includes(value);
    if (filterType === 'prenom') return user.prenom.toLowerCase().includes(value);
    if (filterType === 'sport') {
      return user.Adherent_sport?.some((as: any) =>
        as.Sport?.Name.toLowerCase().includes(value)
      );
    }
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#68071A]/60 scrollbar-track-transparent">
      <div className="mt-6 px-4 sm:px-6 lg:px-12 bg-[#0B0B0E] min-h-screen text-gray-200">
       

        {/* Section de gestion */}
        <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl shadow-xl p-6">
          {/* Contrôles de filtre */}
          <div className="mb-6 flex flex-col md:flex-row gap-4">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="bg-[#1A1A1E] border border-white/10 text-white p-3 rounded-lg focus:outline-none focus:border-[#68071A] transition-colors"
            >
              <option value="nom">Par Nom</option>
              <option value="prenom">Par Prénom</option>
              <option value="sport">Par Sport</option>
            </select>

            <input
              type="text"
              placeholder={`Rechercher par ${filterType === 'nom' ? 'nom' : filterType === 'prenom' ? 'prénom' : 'sport'}`}
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              className="bg-[#1A1A1E] border border-white/10 text-white p-3 rounded-lg focus:outline-none focus:border-[#68071A] transition-colors flex-1 placeholder-gray-500"
            />
          </div>

          {/* Liste des adhérents */}
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#68071A] mx-auto"></div>
              <p className="text-gray-400 mt-2">Chargement des adhérents...</p>
            </div>
          ) : filteredAdherents.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-white/10 rounded-lg">
              <p className="text-gray-400">Aucun utilisateur trouvé</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAdherents.map((user) => (
                <div
                  key={user.id_adherent}
                  className="bg-[#1A1A1E] border border-white/10 p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-white/20 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-white text-lg">
                      {user.nom} {user.prenom}
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      {user.email} · Âge: {user.age}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {user.Adherent_sport?.map((s: any) => (
                        <span
                          key={s.Sport?.id_sport}
                          className="bg-[#68071A]/20 text-red-300 px-2 py-1 rounded text-xs"
                        >
                          {s.Sport?.Name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(user.id_adherent)}
                    className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg text-sm hover:bg-red-500/30 transition-colors border border-red-500/30"
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Statistiques */}
          {!loading && (
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-gray-400 text-sm">
                {filteredAdherents.length} adhérent(s) trouvé(s)
                {filterValue && ` pour "${filterValue}"`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}