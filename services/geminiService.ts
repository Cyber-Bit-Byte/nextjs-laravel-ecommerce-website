
import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS, BRAND_INFO } from "../constants";

// Initialize GoogleGenAI strictly using the process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTechRecommendation = async (userPrompt: string) => {
  // Ensure the API key exists before attempting a call
  if (!process.env.API_KEY) return "API key not configured. I'm currently in demo mode.";

  try {
    const productContext = JSON.stringify(PRODUCTS.map(p => ({
      name: p.name,
      category: p.category,
      price: p.price,
      description: p.description
    })));

    // Correctly usage of ai.models.generateContent with direct parameters
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is asking about tech hardware or IT services. Based on our current inventory below and our company profile, recommend the best items or answer their technical questions.
      Company: ${BRAND_INFO.name}
      Services: ${BRAND_INFO.tagline}
      Inventory Context: ${productContext}
      User Question: ${userPrompt}`,
      config: {
        systemInstruction: `You are an expert PC hardware consultant named 'Cyber AI' representing ${BRAND_INFO.name}. 
        Be professional, technically deep, and always reference products from our inventory. 
        Promote our IT services if asked about software or business solutions.
        Keep answers focused and helpful.`,
        temperature: 0.7,
      },
    });

    // Access .text property directly (do not call as a method)
    return response.text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "I'm having trouble connecting to my knowledge base. How can I help you manually today?";
  }
};
