import { GoogleGenAI } from "@google/genai";
import { LogEntry } from "../types";

const GEMINI_MODEL = "gemini-3-flash-preview";

export const analyzeDeploymentLogs = async (logs: LogEntry[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key missing. Cannot analyze logs.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const logText = logs.map(l => `[${l.timestamp}] [${l.level}] ${l.message}`).join('\n');
  const prompt = `
    You are a DevOps AI Specialist for Crafter CMS. 
    Analyze the following deployment logs. 
    If there is an error, explain the root cause and suggest a fix. 
    If it is successful, provide a brief summary of the deployment performance.
    Keep the tone professional, high-tech, and concise.

    Logs:
    ${logText}
  `;

  try {
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    
    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return "Failed to analyze logs via AI.";
  }
};

export const generateReleaseNotes = async (projectName: string, branch: string): Promise<string> => {
    if (!process.env.API_KEY) {
        return "API Key missing.";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Generate a futuristic, high-tech changelog summary for project "${projectName}" on branch "${branch}". Invent 3 plausible features related to a CMS update (e.g. Content Modeling, GraphQL API, Performance).`;

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt,
        });
        return response.text || "No notes generated.";
    } catch (error) {
        return "Failed to generate release notes.";
    }
}
