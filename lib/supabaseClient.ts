import { createClient } from "@supabase/supabase-js";
import { mockHistory } from "./mockData";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials not found in environment variables. Falling back to local/mock mode.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function seedMockDataIfEmpty() {
  try {
    const { data: existingVideos, error: fetchError } = await supabase
      .from("videos")
      .select("video_id")
      .limit(1);

    if (fetchError) {
      console.error("Error checking database empty state:", fetchError);
      return;
    }

    if (!existingVideos || existingVideos.length === 0) {
      console.log("Supabase database is empty. Seeding mock anomaly detection data...");

      // Insert videos
      const videosToInsert = mockHistory.map((item) => ({
        video_id: item.video_id,
        video_name: item.video_name,
        duration: item.duration,
        predicted_class: item.predicted_class,
        confidence: item.confidence,
        risk_level: item.risk_level,
        status: item.status,
        processing_time: item.processing_time,
        created_at: item.created_at || new Date().toISOString()
      }));

      const { error: videoError } = await supabase.from("videos").insert(videosToInsert);
      if (videoError) throw videoError;

      // Insert segments
      const segmentsToInsert = mockHistory.flatMap((item) =>
        item.segments.map((seg) => ({
          video_id: item.video_id,
          start_row: seg.start,
          end_row: seg.end,
          score: seg.score
        }))
      );
      const { error: segmentError } = await supabase.from("segments").insert(segmentsToInsert);
      if (segmentError) throw segmentError;

      // Insert anomalous regions
      const regionsToInsert = mockHistory.flatMap((item) =>
        item.anomalous_regions.map((reg) => ({
          video_id: item.video_id,
          start_row: reg.start,
          end_row: reg.end,
          max_score: reg.max_score
        }))
      );
      if (regionsToInsert.length > 0) {
        const { error: regionError } = await supabase.from("anomalous_regions").insert(regionsToInsert);
        if (regionError) throw regionError;
      }

      console.log("Mock data seeding completed successfully.");
    }
  } catch (error) {
    console.error("Error seeding mock data to Supabase:", error);
  }
}
