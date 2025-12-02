import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisData } from "../types";

// Define the response schema strictly to ensure reliable JSON parsing
const schema = {
  type: Type.OBJECT,
  properties: {
    framework: {
      type: Type.ARRAY,
      description: "Prioritization framework (4 items)", 
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          weight: { type: Type.NUMBER, description: "Weight (0-100)" },
          description: { type: Type.STRING }
        },
        required: ["name", "weight", "description"]
      }
    },
    companies: {
      type: Type.ARRAY,
      description: "Top 25 ranked companies.",
      items: {
        type: Type.OBJECT,
        properties: {
          rank: { type: Type.INTEGER },
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          score: { type: Type.NUMBER },
          keyFactor: { type: Type.STRING }
        },
        required: ["rank", "name", "category", "score", "keyFactor"]
      }
    },
    topTargets: {
      type: Type.ARRAY,
      description: "Top 3 details.",
      items: {
        type: Type.OBJECT,
        properties: {
          rank: { type: Type.INTEGER },
          name: { type: Type.STRING },
          justificationPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          }
        },
        required: ["rank", "name", "justificationPoints"]
      }
    }
  },
  required: ["framework", "companies", "topTargets"]
};

export const generateBFSIAnalysis = async (): Promise<AnalysisData> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // Prompt strategy: 
  // 1. Keep the list of 25 companies concise (low token count) to save time.
  // 2. Allocate more 'token budget' to the Top 3 Targets to provide the requested depth (4-5 points).
  const prompt = `
    JSON for Arrowhead B2B Strategy (Indian BFSI).
    1. 25 Companies: Rank, Name, Category, Score (1-100), KeyFactor (Max 2 words).
    2. Framework: 4 items, Name, Weight (integer sum 100), Description (Max 3 words).
    3. Top 3 Targets: Rank, Name, JustificationPoints (4 strong strategic points per company. Be punchy.).
    
    CRITICAL: 
    - List of 25 companies must be SUPER FAST/SHORT.
    - Top 3 Targets must have GOOD DEPTH (4-5 points).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        temperature: 0.1, 
        topK: 1, 
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini.");
    }

    const data = JSON.parse(text);
    return {
      ...data,
      generatedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};