import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedItinerary } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateItinerary = async (
  destination: string,
  days: number,
  travelers: number
): Promise<GeneratedItinerary | null> => {
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }

  try {
    const prompt = `Create a detailed travel itinerary for a ${days}-day trip to ${destination} for ${travelers} people. 
    Include a brief description of the vibe.
    Structure the response strictly as JSON with the following schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            description: { type: Type.STRING },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                }
              }
            }
          },
          required: ["destination", "description", "itinerary"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedItinerary;
    }
    return null;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return null;
  }
};
