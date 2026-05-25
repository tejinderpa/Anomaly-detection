import { GoogleGenerativeAI } from "@google/generative-ai";

type AnomalyInput = {
  video_id: string;
  video_name: string;
  duration: number;
  predicted_class: string;
  confidence: number;
  risk_level: string;
  anomalous_regions: Array<{ start: number; end: number; max_score: number }>;
};

type AIReportOutput = {
  summary: string;
  description: string;
  recommendations: string;
  full_report: string;
};

export async function generateAIReport(video: AnomalyInput): Promise<AIReportOutput> {
  const geminiKey = process.env.GEMINI_API_KEY || "";
  const groqKey = process.env.GROQ_API_KEY || "";

  const regionsText = video.anomalous_regions.length
    ? video.anomalous_regions
      .map((r) => `from ${r.start}s to ${r.end}s (peak anomaly score: ${Math.round(r.max_score * 100)}%)`)
      .join(", ")
    : "No anomalous regions detected.";

  const prompt = `You are a professional Security Operations Center (SOC) analyst reviewing an AI-detected video anomaly.
Analyze the following video metadata and output a detailed incident report:
- Video ID: ${video.video_id}
- Video Filename: ${video.video_name}
- Video Duration: ${video.duration} seconds
- Predicted Event Class: ${video.predicted_class} (e.g., Robbery, Fighting, Assault, etc.)
- Model Confidence Score: ${Math.round(video.confidence * 100)}%
- Operational Risk Level: ${video.risk_level}
- Anomalous Segments Localized: ${regionsText}

Please generate an incident assessment. You MUST respond with a JSON object containing exactly the following keys:
{
  "summary": "A 1-2 sentence high-level executive summary summarizing the event.",
  "description": "A detailed security analyst description of the incident. Describe the spatiotemporal timeline of the anomalies, the escalating risk profiles based on the timestamps, and structural details about the classified threat.",
  "recommendations": "A list of bulleted, actionable incident response steps for facility staff or law enforcement (format as markdown bullet points).",
  "full_report": "A comprehensive, formal security report including an overview, timelines, threat verification protocols, and mitigation strategies (format as clean markdown text)."
}
Ensure the output is valid JSON and only contains the JSON object.`;

  if (geminiKey) {
    try {
      console.log("Generating report using Gemini API (primary model)...");
      const genAI = new GoogleGenerativeAI(geminiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const response = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" }
      });
      const text = response.response.text();
      try {
        return JSON.parse(text) as AIReportOutput;
      } catch (parseError) {
        console.error('Failed to parse Gemini response JSON:', parseError);
        // Proceed to fallback mechanisms
      }
    } catch (error) {
      console.warn("Primary Gemini model failed, attempting Groq fallback...", error);
      // If Gemini fails (e.g., 404), skip Gemini fallback and go to Groq directly
      // Proceed to Groq handling below
    }
  }

  if (groqKey) {
    try {
      console.log("Generating report using Groq API...");
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          response_format: { type: "json_object" },
          messages: [
            {
              role: "system",
              content: "You are a professional security operations center (SOC) analyst. You only return valid JSON matching the requested structure."
            },
            { role: "user", content: prompt }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`Groq API returned status ${response.status}`);
      }

      const data = await response.json();
      const text = data.choices[0]?.message?.content || "";
      try {
        return JSON.parse(text) as AIReportOutput;
      } catch (parseError) {
        console.error('Failed to parse Groq response JSON:', parseError);
        // Proceed to final fallback
      }
    } catch (error) {
      console.error("Groq API call failed, falling back to mock report...", error);
    }
  }

  // Final fallback to mock generated report
  console.log("Using local fallback generator for incident report...");
  return {
    summary: `Anomalous activity classification of "${video.predicted_class}" with ${Math.round(video.confidence * 100)}% confidence was detected in ${video.video_name}.`,
    description: `The spatiotemporal anomaly detection model localized anomalous events within the surveillance timeline. The event has been flagged with an operational risk rating of "${video.risk_level}". The temporal localization identified high-severity regions: ${regionsText}.`,
    recommendations: `* Immediate: Dispatch a field patrol officer to verify the status at the localized region.\n* Operations: Review the high-scoring segments (${regionsText}) on the primary security monitor.\n* Reporting: Archive the analysis report JSON and flag the database entry for supervisor review.`,
    full_report: `### Security Operations Incident Audit\n\n**Incident ID:** ${video.video_id}\n**Source video:** ${video.video_name}\n\n#### Threat Overview\nDuring automated monitoring, the I3D feature extraction and TCN temporal classification pipeline triggered a high-probability alert for a **${video.predicted_class}** event. The incident exhibits a **${video.risk_level}** severity level.\n\n#### Temporal Timeline Analysis\n* **Timeline Location:** ${regionsText}\n* **Risk Profile:** The scoring indicates immediate security presence is warranted during these intervals. Normal monitoring should be resumed for other segments.`
  };
}
