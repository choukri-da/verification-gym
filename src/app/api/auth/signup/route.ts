// app/api/auth/signup/route.ts
/*
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: NextRequest) {
  const {
    nom,
    prenom,
    email,
    password,
    age,
    gender,
    sports,
    groups,
  }: {
    nom: string;
    prenom: string;
    email: string;
    password: string;
    age: number;
    gender: string;
    sports: number[];
    groups: number[];
  } = await req.json();

  try {
    // 1. Register the user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError || !authData.user) {
      console.error("Auth error:", authError);
      return NextResponse.json(
        { error: authError?.message || "Signup failed" },
        { status: 400 }
      );
    }

    // 2. Insert into your custom Adherent table
    const { data: adherent, error: adherentError } = await supabase
      .from("Adherent")
      .insert([
        {
          nom,
          prenom,
          email,
          password, // Storing manually (you are responsible for security)
          age,
          gender,
          role: "Athlete",
          next_adherent_inbody_rdv: null,
          inscription_status: "pending",
        },
      ])
      .select("id_adherent")
      .single();

    if (adherentError || !adherent) {
      console.error("Adherent insert error:", adherentError);
      return NextResponse.json(
        { error: "Failed to create adherent record" },
        { status: 500 }
      );
    }

    const id_adherent = adherent.id_adherent;

    // 3. Insert sports
    if (sports?.length > 0) {
      const adherentSports = sports.map((id_sport) => ({
        id_adherent,
        id_sport,
      }));
      const { error: sportError } = await supabase
        .from("Adherent_sport")
        .insert(adherentSports);
      if (sportError) {
        console.error("Adherent_sport insert error:", sportError);
        return NextResponse.json(
          { error: "Failed to link sports" },
          { status: 500 }
        );
      }
    }

    // 4. Insert groups
    if (groups?.length > 0) {
      const adherentGroups = groups.map((id_group) => ({
        id_adherent,
        id_group,
      }));
      const { error: groupError } = await supabase
        .from("Adherent_group")
        .insert(adherentGroups);
      if (groupError) {
        console.error("Adherent_group insert error:", groupError);
        return NextResponse.json(
          { error: "Failed to link groups" },
          { status: 500 }
        );
      }
    }

    // ✅ Done
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json(
      { error: "Unexpected server error" },
      { status: 500 }
    );
  }
}
*/
