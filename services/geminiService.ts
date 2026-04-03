
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export async function generateProductInsight(productName: string, description: string): Promise<string> {
  if (!process.env.API_KEY) return "AI insights are currently unavailable.";
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert sales consultant for a luxury brand. Write a short, persuasive 2-sentence paragraph explaining why the product "${productName}" is a must-have, based on this description: ${description}. Focus on lifestyle benefits and quality.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 150,
      }
    });
    
    return response.text || "This premium item is designed for those who value excellence and style.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Crafted with precision for the discerning individual.";
  }
}
