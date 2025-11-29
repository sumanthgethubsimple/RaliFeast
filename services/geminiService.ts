import { GoogleGenAI, Type } from "@google/genai";
import { MenuItem } from "../types";

const apiKey = process.env.API_KEY;

export const getStationFoodRecommendations = async (station: string): Promise<MenuItem[]> => {
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables. Returning default menu.");
    return [];
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `Suggest 5 popular local food items that are likely available for delivery at or near ${station} railway station in India. 
    Focus on local specialties if possible. 
    Return a JSON array where each item has a name, description (short, appetizing), price (estimated in INR between 50-300), and isVeg (boolean).`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING },
                    price: { type: Type.NUMBER },
                    isVeg: { type: Type.BOOLEAN }
                }
            }
        }
      }
    });

    const data = JSON.parse(response.text || "[]");
    
    return data.map((item: any, index: number) => ({
      id: `ai-${index}-${Date.now()}`,
      name: item.name,
      description: item.description,
      price: item.price,
      isVeg: item.isVeg,
      isRecommended: true
    }));

  } catch (error) {
    console.error("Failed to fetch food recommendations:", error);
    return [];
  }
};