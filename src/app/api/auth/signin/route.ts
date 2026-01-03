/*
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.session) {
      return NextResponse.json(
        { error: error?.message || "Invalid email or password." },
        { status: 401 }
      );
    }

    const { access_token, refresh_token } = data.session;

    const { data: adherentData, error: adherentError } = await supabase
      .from("Adherent")
      .select("role")
      .eq("email", email)
      .single();

    if (adherentError) {
      console.warn("Could not fetch role:", adherentError.message);
    }

    return NextResponse.json(
      {
        session: data.session,
        user: data.user,
        access_token,
        refresh_token,
        role: adherentData?.role ?? null,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Unexpected error in /api/auth/signin:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
*/