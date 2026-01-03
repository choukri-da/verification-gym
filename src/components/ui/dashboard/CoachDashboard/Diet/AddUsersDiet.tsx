"use client";

import { useState, useEffect } from "react";


type Adherent = {
  id_adherent: number;
  nom: string;
  prenom: string;
};

type Food = {
  id_food: number;
  name: string;
};

export default function AddUsersDiet() {
  const [adherents, setAdherents] = useState<Adherent[]>([]);
  const [foods, setFoods] = useState<Food[]>([]);
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [selectedFoods, setSelectedFoods] = useState<Food[]>([]);
  const [mealType, setMealType] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [status, setStatus] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      // Mock data pour la démo
      const mockAdherents: Adherent[] = [
        { id_adherent: 1, nom: "Doe", prenom: "John" },
        { id_adherent: 2, nom: "Smith", prenom: "Anna" },
        { id_adherent: 3, nom: "Martin", prenom: "Pierre" },
      ];

      const mockFoods: Food[] = [
        { id_food: 1, name: "Poulet Grillée" },
        { id_food: 2, name: "Riz Complet" },
        { id_food: 3, name: "Légumes Vapeur" },
        { id_food: 4, name: "Oeufs Durs" },
        { id_food: 5, name: "Avocat" },
        { id_food: 6, name: "Saumon" },
        { id_food: 7, name: "Pâtes Complètes" },
        { id_food: 8, name: "Fruits Frais" },
      ];

      setAdherents(mockAdherents);
      setFoods(mockFoods);
    };

    fetchData();
  }, []);

  const handleSubmit = async () => {
    if (!selectedUser || !mealType || !selectedDate) {
      setStatus("Veuillez sélectionner un utilisateur, un type de repas et une date.");
      return;
    }

    if (selectedFoods.length === 0) {
      setStatus("Veuillez sélectionner au moins un aliment.");
      return;
    }

    // Simulation d'ajout
    setStatus("Régime alimentaire ajouté avec succès !");
    setTimeout(() => {
      setMealType("");
      setSelectedFoods([]);
      setSelectedDate("");
      setSelectedUser(null);
      setStatus(null);
    }, 2000);
  };

  const handleFoodSelect = (food: Food) => {
    setSelectedFoods((prev) =>
      prev.some((f) => f.id_food === food.id_food)
        ? prev.filter((f) => f.id_food !== food.id_food)
        : [...prev, food]
    );
  };

  return (
    <>
      {/* Carte principale */}
      <div
        className="w-full bg-[#0B0B0E] rounded-xl p-6 cursor-pointer hover:bg-gray-800/20 transition-colors"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-white">Ajouter un Régime</h3>
            <p className="text-sm text-gray-400 mt-1">Sélectionnez les repas et assignez aux utilisateurs</p>
          </div>
          <button className="bg-[#68071A] text-white px-4 py-2 rounded-lg font-medium w-full sm:w-auto">
            Ajouter
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 overflow-y-auto">
          <div className="w-full max-w-4xl bg-[#0B0B0E] text-white rounded-xl p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-xl font-bold text-gray-400 hover:text-white"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-6 text-white">Ajouter un Régime Alimentaire</h2>

            {/* Formulaire */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block mb-2 font-medium text-gray-300">Utilisateur:</label>
                <select
                  className="w-full p-3 bg-gray-800 rounded-lg text-white"
                  value={selectedUser ?? ""}
                  onChange={(e) => setSelectedUser(Number(e.target.value))}
                >
                  <option value="">-- Choisir un utilisateur --</option>
                  {adherents.map((user) => (
                    <option key={user.id_adherent} value={user.id_adherent}>
                      {user.prenom} {user.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-medium text-gray-300">Type de Repas:</label>
                <select
                  className="w-full p-3 bg-gray-800 rounded-lg text-white"
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value)}
                >
                  <option value="">-- Choisir un repas --</option>
                  <option value="Petit-déjeuner">Petit-déjeuner</option>
                  <option value="Déjeuner">Déjeuner</option>
                  <option value="Dîner">Dîner</option>
                  <option value="Collation">Collation</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2 font-medium text-gray-300">Date:</label>
                <input
                  type="date"
                  className="w-full p-3 bg-gray-800 rounded-lg text-white"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>

            {/* Sélection des aliments */}
            <div className="mb-6">
              <label className="block mb-3 font-medium text-gray-300">Aliments:</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {foods.map((food) => (
                  <div
                    key={food.id_food}
                    className={`cursor-pointer p-3 rounded-lg text-sm font-medium transition-colors ${
                      selectedFoods.some((f) => f.id_food === food.id_food)
                        ? "bg-[#68071A] text-white"
                        : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                    }`}
                    onClick={() => handleFoodSelect(food)}
                  >
                    {food.name}
                  </div>
                ))}
              </div>
            </div>

            {/* Aliments sélectionnés */}
            {selectedFoods.length > 0 && (
              <div className="mb-6">
                <p className="font-medium text-gray-300 mb-3">Aliments sélectionnés ({selectedFoods.length}):</p>
                <div className="flex flex-wrap gap-2">
                  {selectedFoods.map((food) => (
                    <div
                      key={food.id_food}
                      className="bg-[#68071A] text-white px-3 py-2 rounded-lg text-sm flex items-center gap-2"
                    >
                      <span>{food.name}</span>
                      <button
                        className="text-white hover:text-gray-300 text-xs"
                        onClick={() =>
                          setSelectedFoods((prev) =>
                            prev.filter((f) => f.id_food !== food.id_food)
                          )
                        }
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bouton de soumission */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <button
                onClick={handleSubmit}
                className="bg-[#68071A] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#7F1225] transition-colors"
              >
                Ajouter le Régime
              </button>
              
              {status && (
                <p className={`text-sm ${
                  status.includes("succès") ? "text-green-400" : "text-red-400"
                }`}>
                  {status}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}