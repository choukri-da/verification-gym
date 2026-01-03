'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AssignCoach() {
  const [form, setForm] = useState({ id_adherent: '', id_group: '' });
  const [adherents, setAdherents] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [coaches, setCoaches] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const { data: adherentsData, error: adherentsError } = await supabase
        .from('Adherent')
        .select('id_adherent, nom, prenom, email');

      const { data: groupsData, error: groupsError } = await supabase
        .from('Group')
        .select('id_group, group_name, id_sport');

      const { data: coachesData, error: coachesError } = await supabase
        .from('Coach')
        .select('id_coach, nom, prenom, email');

      if (adherentsError || groupsError || coachesError) {
        throw adherentsError || groupsError || coachesError;
      }

      setAdherents(adherentsData || []);
      setGroups(groupsData || []);
      setCoaches(coachesData || []);
    } catch (error) {
      alert('Error fetching data: ' + (error instanceof Error ? error.message : String(error)));
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => setForm({ id_adherent: '', id_group: '' });

  const handleSubmit = async () => {
    const { id_adherent, id_group } = form;
    if (!id_adherent || !id_group) {
      alert('Veuillez sélectionner un adhérent et un groupe.');
      return;
    }

    setLoading(true);

    try {
      const adherent = adherents.find((a) => a.id_adherent.toString() === id_adherent);
      const group = groups.find((g) => g.id_group.toString() === id_group);

      if (!adherent || !group) {
        alert('Adhérent ou groupe sélectionné non trouvé.');
        setLoading(false);
        return;
      }

      const { data: coachData, error: coachError } = await supabase
        .from('Coach')
        .insert([
          {
            nom: adherent.nom,
            prenom: adherent.prenom,
            email: adherent.email,
            age: null,
            id_sport: group.id_sport,
          },
        ])
        .select()
        .single();

      if (coachError || !coachData) throw coachError || new Error('Échec de la création du coach');

      const { error: sportCoachError } = await supabase.from('Sport_coach').insert([
        {
          id_coach: coachData.id_coach,
          id_sport: group.id_sport,
          id_group: group.id_group,
        },
      ]);

      if (sportCoachError) throw sportCoachError;

      const { error: updateRoleError } = await supabase
        .from('Adherent')
        .update({ role: 'Coach' })
        .eq('id_adherent', adherent.id_adherent);

      if (updateRoleError) throw updateRoleError;

      alert('Coach assigné avec succès !');
      resetForm();
      fetchData();
    } catch (error: any) {
      alert('Erreur : ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCoach = async (coach: any) => {
    const confirmDelete = confirm(
      `Êtes-vous sûr de vouloir supprimer le Coach ${coach.prenom} ${coach.nom} ?`
    );
    if (!confirmDelete) return;

    try {
      // Remove from Coach table
      const { error: deleteError } = await supabase
        .from('Coach')
        .delete()
        .eq('id_coach', coach.id_coach);

      if (deleteError) throw deleteError;

      // Update Adherent role back to Athlete
      const { error: roleUpdateError } = await supabase
        .from('Adherent')
        .update({ role: 'Athlete' })
        .eq('email', coach.email);

      if (roleUpdateError) throw roleUpdateError;

      alert('Coach supprimé et rôle mis à jour.');
      fetchData();
    } catch (error: any) {
      alert('Erreur lors de la suppression : ' + error.message);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#68071A]/60 scrollbar-track-transparent">
      <div className="mt-6 px-4 sm:px-6 lg:px-12 bg-[#0B0B0E] min-h-screen text-gray-200">
        {/* En-tête */}
        

        <div className="space-y-8">
          {/* Assign Coach Form */}
          <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl shadow-xl p-6">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-white">Assigner un Coach</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-300">Sélectionner un Adhérent</label>
                  <Select
                    value={form.id_adherent}
                    onValueChange={(val) => setForm({ ...form, id_adherent: val })}
                  >
                    <SelectTrigger className="bg-[#1A1A1E] border-white/10 text-white">
                      <SelectValue placeholder="Choisir un adhérent" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1E] border-white/10 text-white">
                      {adherents.map((a) => (
                        <SelectItem key={a.id_adherent} value={a.id_adherent.toString()}>
                          {a.prenom} {a.nom}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-300">Sélectionner un Groupe</label>
                  <Select
                    value={form.id_group}
                    onValueChange={(val) => setForm({ ...form, id_group: val })}
                  >
                    <SelectTrigger className="bg-[#1A1A1E] border-white/10 text-white">
                      <SelectValue placeholder="Choisir un groupe" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1E] border-white/10 text-white">
                      {groups.map((g) => (
                        <SelectItem key={g.id_group} value={g.id_group.toString()}>
                          {g.group_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleSubmit} 
                disabled={loading}
                className="bg-[#68071A] hover:bg-[#68071A]/80 text-white"
              >
                {loading ? 'Assignation...' : 'Assigner le Coach'}
              </Button>
            </div>
          </div>

          {/* Existing Coaches List */}
          <div className="bg-[#16161A]/60 backdrop-blur-xl rounded-2xl shadow-xl p-6">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-white">Coachs Actuels</h2>
              {coaches.length === 0 ? (
                <div className="text-center py-8 border-2 border-dashed border-white/10 rounded-lg">
                  <p className="text-gray-400">Aucun coach trouvé</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {coaches.map((coach) => (
                    <div
                      key={coach.id_coach}
                      className="bg-[#1A1A1E] border border-white/10 p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-white/20 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-white text-lg">
                          {coach.prenom} {coach.nom}
                        </p>
                        <p className="text-gray-400 text-sm mt-1">
                          {coach.email}
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        onClick={() => handleDeleteCoach(coach)}
                        className="bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30"
                      >
                        Supprimer
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}