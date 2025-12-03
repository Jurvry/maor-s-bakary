import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CustomCakeProposal } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateBakeryProposal = async (userRequest: string, language: 'en' | 'he' = 'en'): Promise<CustomCakeProposal | null> => {
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }

  const langName = language === 'he' ? 'Hebrew' : 'English';

  try {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: `A creative and appetizing name for the bakery item in ${langName}.` },
        description: { type: Type.STRING, description: `A vivid, mouth-watering description of the item in ${langName}, mentioning flavors and textures.` },
        ingredients: { 
          type: Type.ARRAY, 
          items: { type: Type.STRING },
          description: `Key ingredients or flavor profiles in ${langName}.`
        },
        estimatedPrice: { type: Type.NUMBER, description: "An estimated price in USD based on complexity (between 30 and 200)." },
        reasoning: { type: Type.STRING, description: `Brief explanation of why this design fits the user's request, in ${langName}.` }
      },
      required: ["title", "description", "ingredients", "estimatedPrice", "reasoning"]
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are the master baker at "Maor's Bakery", a high-end artisan bakery known for emotional connection and exquisite taste. 
      The customer has a special request: "${userRequest}". 
      Propose a custom bakery creation that fulfills their request perfectly. 
      IMPORTANT: Provide the response fields (title, description, ingredients, reasoning) strictly in ${langName}.
      Be warm, professional, and creative.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: `You are an expert pastry chef assisting a customer with a custom order. Your tone is warm, inviting, and professional. You must respond in ${langName}.`
      }
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text) as CustomCakeProposal;

  } catch (error) {
    console.error("Error generating proposal:", error);
    return null;
  }
};