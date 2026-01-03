"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import Mealcard, { FoodItem } from "@/components/ui/dashboard/dashboardcard/Mealcard";

type DietEntry = {
  meal_type: string;
  id_food: number;
  Date: string;
  Food?: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  } | null;
};

export default function DietEntries() {
  const [dietEntries, setDietEntries] = useState<DietEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const useSupabase = process.env.NEXT_PUBLIC_USE_SUPABASE === "true";

  useEffect(() => {
    const fetchDietEntries = async () => {
      setLoading(true);

      // 🧩 MOCK MODE (no database)
      if (!useSupabase) {
        console.log("⚠️ Using mock diet data (Supabase disabled)");
        const mockData: DietEntry[] = [
          {
            meal_type: "Breakfast",
            id_food: 1,
            Date: "2025-10-17",
            Food: {
              name: "Oatmeal with Banana",
              calories: 320,
              protein: 10,
              carbs: 60,
              fat: 5,
            },
          },
          {
            meal_type: "Lunch",
            id_food: 2,
            Date: "2025-10-17",
            Food: {
              name: "Grilled Chicken Salad",
              calories: 450,
              protein: 35,
              carbs: 25,
              fat: 18,
            },
          },
          {
            meal_type: "Dinner",
            id_food: 3,
            Date: "2025-10-17",
            Food: {
              name: "Salmon with Rice",
              calories: 600,
              protein: 40,
              carbs: 50,
              fat: 20,
            },
          },
        ];

        setDietEntries(mockData);
        setLoading(false);
        return;
      }

      // ✅ REAL SUPABASE MODE
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError || !user) {
          console.error("User not authenticated", userError);
          setLoading(false);
          return;
        }

        const { data: adherent, error: adherentError } = await supabase
          .from("Adherent")
          .select("id_adherent")
          .eq("email", user.email)
          .single();

        if (adherentError || !adherent) {
          console.error("Adherent not found", adherentError);
          setLoading(false);
          return;
        }

        const today = new Date().toISOString().slice(0, 10);

        const { data, error } = await supabase
          .from("Diet")
          .select(
            `
            meal_type,
            id_food,
            Date,
            Food (
              name,
              calories,
              protein,
              carbs,
              fat
            )
          `
          )
          .eq("id_adherent", adherent.id_adherent)
          .eq("Date", today)
          .order("meal_type");

        if (error) {
          console.error("Error fetching diet entries:", error);
        } else {
          setDietEntries(
            (data || []).map((entry: any) => ({
              ...entry,
              Food: Array.isArray(entry.Food) ? entry.Food[0] ?? null : entry.Food ?? null,
            }))
          );
        }
      } catch (err) {
        console.error("Unexpected error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDietEntries();
  }, [useSupabase]);

  if (loading) return <div className="p-6 text-center">Loading diet entries...</div>;
  if (dietEntries.length === 0)
    return <div className="p-6 text-center">No diet entries for today.</div>;

  // 🍽️ Separate breakfast, lunch, and dinner
  const breakfastRows: FoodItem[] = [];
  const lunchRows: FoodItem[] = [];
  const dinnerRows: FoodItem[] = [];

  dietEntries.forEach((entry) => {
    if (!entry.Food) return;

    const foodItem: FoodItem = {
      name: entry.Food.name,
      calories: entry.Food.calories,
      protein: entry.Food.protein,
      carbs: entry.Food.carbs,
      fat: entry.Food.fat,
    };

    switch (entry.meal_type.toLowerCase()) {
      case "breakfast":
        breakfastRows.push(foodItem);
        break;
      case "lunch":
        lunchRows.push(foodItem);
        break;
      case "dinner":
        dinnerRows.push(foodItem);
        break;
      default:
        break;
    }
  });

  return (
    <div>
      <Mealcard breakfastRows={breakfastRows} lunchRows={lunchRows} dinnerRows={dinnerRows} />
    </div>
  );
}
