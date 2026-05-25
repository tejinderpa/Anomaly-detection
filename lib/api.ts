import type { AnomalyAnalysisResult } from "@/types/anomaly";
import { mockAnalysisResult } from "@/lib/mockData";
import { supabase, seedMockDataIfEmpty } from "./supabaseClient";

const MOCK_API_DELAY_MS = 700;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function analyzeVideo(file: File): Promise<AnomalyAnalysisResult> {
  await wait(MOCK_API_DELAY_MS);

  // Generate a random video_id
  const randNum = Math.floor(10 + Math.random() * 90);
  const dateStr = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 8);
  const timeStr = new Date().toTimeString().replace(/[: ]/g, "").slice(0, 6);
  const video_id = `cam-${randNum}-${dateStr}-${timeStr}`;

  // Randomize classes
  const classes = ["Robbery", "Assault", "Fighting", "Normal", "Accident"];
  // Determine predicted class based on max segment score
  // const maxScore = Math.max(...segments.map(s => s.score));
  // let predicted_class = "Normal";
  // if (maxScore >= 0.6) {
  //   // High anomaly score, choose a non‑normal class based on random selection (excluding Normal)
  //   const anomalyClasses = classes.filter(c => c !== "Normal");
  //   predicted_class = anomalyClasses[Math.floor(Math.random() * anomalyClasses.length)];
  // } else {
  //   predicted_class = "Normal";
  // }
  // const confidence = Number((0.7 + Math.random() * 0.25).toFixed(2));
  
// risk_level will be calculated after predicting class
  const duration = Math.floor(60 + Math.random() * 120); // 60 - 180s
  const segmentDuration = 8;
  const numSegments = Math.ceil(duration / segmentDuration);

  // Generate segments
const segments: any[] = [];
for (let i = 0; i < numSegments; i++) {
  const start = i * segmentDuration;
  const end = Math.min(start + segmentDuration, duration);
  const score = Number((0.05 + Math.random() * 0.12).toFixed(2));
  segments.push({ start, end, score });
}

// Determine predicted class based on max segment score
const maxScore = Math.max(...segments.map(s => s.score));
let predicted_class = "Normal";
if (maxScore >= 0.6) {
  const anomalyClasses = classes.filter(c => c !== "Normal");
  predicted_class = anomalyClasses[Math.floor(Math.random() * anomalyClasses.length)];
}
const confidence = Number((0.7 + Math.random() * 0.25).toFixed(2));
const risk_level = predicted_class === "Normal" ? "Low" :
                   predicted_class === "Accident" ? "Medium" : "High";

// Generate anomaly region indices based on predicted class
const anomalyStartIndex = predicted_class !== "Normal" ? Math.floor(Math.random() * (numSegments - 4)) : -1;
const anomalyEndIndex = anomalyStartIndex !== -1 ? anomalyStartIndex + Math.floor(2 + Math.random() * 3) : -1;

// Boost scores for anomalous segments if any
if (anomalyStartIndex !== -1) {
  for (let i = anomalyStartIndex; i <= anomalyEndIndex && i < segments.length; i++) {
    segments[i].score = Number((0.65 + Math.random() * 0.32).toFixed(2));
  }
}

  // Generate anomalous regions
  const anomalous_regions: any[] = [];
  if (anomalyStartIndex !== -1) {
    const start = anomalyStartIndex * segmentDuration;
    const end = Math.min((anomalyEndIndex + 1) * segmentDuration, duration);
    const scoresInRegion = segments.slice(anomalyStartIndex, anomalyEndIndex + 1).map(s => s.score);
    const max_score = Math.max(...scoresInRegion);
    anomalous_regions.push({ start, end, max_score });
  }

  const result: AnomalyAnalysisResult = {
    video_id,
    video_name: file.name,
    duration,
    segments,
    anomalous_regions,
    predicted_class,
    confidence,
    risk_level: risk_level as any,
    status: "complete",
    created_at: new Date().toISOString(),
    processing_time: Number((10 + Math.random() * 15).toFixed(1))
  };

  // Write video to Supabase (awaited)
  const { error: videoError } = await supabase.from("videos").insert({
    video_id: result.video_id,
    video_name: result.video_name,
    duration: result.duration,
    predicted_class: result.predicted_class,
    confidence: result.confidence,
    risk_level: result.risk_level,
    status: result.status,
    processing_time: result.processing_time,
    created_at: result.created_at
  });
  if (videoError) console.error("Failed to insert video into database:", videoError);

  // Write segments to Supabase (non-blocking)
  const segmentsPayload = result.segments.map(seg => ({
    video_id: result.video_id,
    start_row: seg.start,
    end_row: seg.end,
    score: seg.score
  }));
  supabase.from("segments").insert(segmentsPayload).then(({ error }) => {
    if (error) console.error("Failed to insert segments into database:", error);
  });

  // Write regions to Supabase (non-blocking)
  if (result.anomalous_regions.length > 0) {
    const regionsPayload = result.anomalous_regions.map(reg => ({
      video_id: result.video_id,
      start_row: reg.start,
      end_row: reg.end,
      max_score: reg.max_score
    }));
    supabase.from("anomalous_regions").insert(regionsPayload).then(({ error }) => {
      if (error) console.error("Failed to insert anomalous regions into database:", error);
    });
  }

  // Trigger report generation in background
  try {
    // Trigger report generation using an absolute URL to ensure proper routing
    const endpoint = typeof window !== "undefined" ? `${window.location.origin}/api/generate-report` : "/api/generate-report";
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ video_id: result.video_id })
    }).catch(err => console.error("Async report gen failed:", err));
  } catch (err) {
    console.error("Failed to trigger AI report generation:", err);
  }

  return result;
}

export async function getAnalysisResult(id: string): Promise<AnomalyAnalysisResult> {
  const { data: video, error: videoError } = await supabase
    .from("videos")
    .select("*")
    .eq("video_id", id)
    .maybeSingle();

  if (videoError || !video) {
    console.warn(`Video ${id} not found in Supabase. Falling back to mock.`);
    return mockAnalysisResult;
  }

  const { data: segments } = await supabase
    .from("segments")
    .select("start_row, end_row, score")
    .eq("video_id", id)
    .order("start_row", { ascending: true });

  const { data: regions } = await supabase
    .from("anomalous_regions")
    .select("start_row, end_row, max_score")
    .eq("video_id", id)
    .order("start_row", { ascending: true });

  return {
    video_id: video.video_id,
    video_name: video.video_name,
    duration: video.duration,
    predicted_class: video.predicted_class,
    confidence: video.confidence,
    risk_level: video.risk_level as any,
    status: video.status as any,
    processing_time: video.processing_time,
    created_at: video.created_at,
    segments: (segments || []).map((s: any) => ({
      start: s.start_row,
      end: s.end_row,
      score: s.score
    })),
    anomalous_regions: (regions || []).map((r: any) => ({
      start: r.start_row,
      end: r.end_row,
      max_score: r.max_score
    }))
  };
}

export async function getAnalysisHistory(): Promise<AnomalyAnalysisResult[]> {
  await seedMockDataIfEmpty();

  const { data: videos, error: videoError } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false });

  if (videoError || !videos) {
    console.error("Error fetching history from Supabase:", videoError);
    return [];
  }

  const results: AnomalyAnalysisResult[] = [];
  for (const video of videos) {
    const { data: segments } = await supabase
      .from("segments")
      .select("start_row, end_row, score")
      .eq("video_id", video.video_id)
      .order("start_row", { ascending: true });

    const { data: regions } = await supabase
      .from("anomalous_regions")
      .select("start_row, end_row, max_score")
      .eq("video_id", video.video_id)
      .order("start_row", { ascending: true });

    results.push({
      video_id: video.video_id,
      video_name: video.video_name,
      duration: video.duration,
      predicted_class: video.predicted_class,
      confidence: video.confidence,
      risk_level: video.risk_level as any,
      status: video.status as any,
      processing_time: video.processing_time,
      created_at: video.created_at,
      segments: (segments || []).map((s: any) => ({
        start: s.start_row,
        end: s.end_row,
        score: s.score
      })),
      anomalous_regions: (regions || []).map((r: any) => ({
        start: r.start_row,
        end: r.end_row,
        max_score: r.max_score
      }))
    });
  }
  return results;
}

