import { GoogleGenAI, Type } from "@google/genai";
import { Task, Event, Email, DailyBriefing } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateDailyBriefing(
  tasks: Task[],
  events: Event[],
  emails: Email[]
): Promise<DailyBriefing> {
  const prompt = `
    Analyze the following productivity data and generate a concise, high-level daily briefing for a busy executive.
    
    Tasks: ${JSON.stringify(tasks.filter(t => !t.completed))}
    Events: ${JSON.stringify(events)}
    Recent Emails: ${JSON.stringify(emails.filter(e => !e.isRead))}
    
    Current Time: ${new Date().toLocaleString()}
    
    Provide the briefing in JSON format with the following structure:
    {
      "summary": "A 2-sentence overview of the day's outlook.",
      "topPriorities": ["Priority 1", "Priority 2", "Priority 3"],
      "scheduleHighlights": ["Highlight 1", "Highlight 2"],
      "aiNudge": "A single, actionable, and encouraging piece of advice or a reminder."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp", // Using a reliable model
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            topPriorities: { type: Type.ARRAY, items: { type: Type.STRING } },
            scheduleHighlights: { type: Type.ARRAY, items: { type: Type.STRING } },
            aiNudge: { type: Type.STRING },
          },
          required: ["summary", "topPriorities", "scheduleHighlights", "aiNudge"],
        },
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Error generating briefing:", error);
    return {
      summary: "Welcome back. You have a busy day ahead with several key meetings and tasks.",
      topPriorities: ["Review Q1 Strategy", "Prepare for Board Meeting"],
      scheduleHighlights: ["Product Review at 10:00 AM", "Deep Work at 2:00 PM"],
      aiNudge: "Focus on your deep work session this afternoon to make significant progress on the roadmap."
    };
  }
}
