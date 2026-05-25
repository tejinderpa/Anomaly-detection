import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";
import { generateAIReport } from "@/lib/aiService";

export async function POST(req: NextRequest) {
  try {
    const { video_id, force = false } = await req.json();

    if (!video_id) {
      return NextResponse.json({ error: "Missing video_id parameter" }, { status: 400 });
    }

    // Check if report already exists in database
    if (!force) {
      const { data: existingReport, error: checkError } = await supabase
        .from("ai_reports")
        .select("*")
        .eq("video_id", video_id)
        .maybeSingle();

      if (!checkError && existingReport) {
        return NextResponse.json(existingReport);
      }
    }

    // Fetch video details
    const { data: video, error: videoError } = await supabase
      .from("videos")
      .select("*")
      .eq("video_id", video_id)
      .maybeSingle();

    if (videoError || !video) {
      return NextResponse.json({ error: `Video not found: ${videoError?.message || "Not found"}` }, { status: 404 });
    }

    // Fetch anomalous regions details
    const { data: regions, error: regionsError } = await supabase
      .from("anomalous_regions")
      .select("start_row, end_row, max_score")
      .eq("video_id", video_id);

    if (regionsError) {
      return NextResponse.json({ error: `Failed to fetch regions: ${regionsError.message}` }, { status: 500 });
    }

    // Format for AI service
    const formattedRegions = (regions || []).map((r: any) => ({
      start: r.start_row,
      end: r.end_row,
      max_score: r.max_score
    }));

    const aiInput = {
      video_id: video.video_id,
      video_name: video.video_name,
      duration: video.duration,
      predicted_class: video.predicted_class,
      confidence: video.confidence,
      risk_level: video.risk_level,
      anomalous_regions: formattedRegions
    };

    // Generate AI report
    const reportData = await generateAIReport(aiInput);

    // Save/upsert report in database
    const reportPayload = {
      video_id,
      summary: reportData.summary,
      description: reportData.description,
      recommendations: reportData.recommendations,
      full_report: reportData.full_report,
      generated_at: new Date().toISOString()
    };

    const { error: upsertError } = await supabase
      .from("ai_reports")
      .upsert(reportPayload);

    if (upsertError) {
      console.error("Failed to upsert report into database:", upsertError);
    }

    return NextResponse.json(reportPayload);
  } catch (error: any) {
    console.error("Error in generate-report API route:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
