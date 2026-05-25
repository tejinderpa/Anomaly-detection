import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET() {
  let supabaseStatus = "Disconnected";
  try {
    const { error } = await supabase.from("videos").select("video_id").limit(1);
    if (!error) {
      supabaseStatus = "Connected";
    } else {
      console.error("Health check database query failed:", error.message);
    }
  } catch (err) {
    console.error("Health check database error:", err);
  }

  const geminiConfigured = !!process.env.GEMINI_API_KEY;
  const groqConfigured = !!process.env.GROQ_API_KEY;

  return NextResponse.json({
    supabase: supabaseStatus,
    gemini: geminiConfigured ? "Configured" : "Not Configured",
    groq: groqConfigured ? "Configured" : "Not Configured"
  });
}
