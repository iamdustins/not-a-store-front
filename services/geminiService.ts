
import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- ${p.name} ($${p.price}): ${p.description}`
  ).join('\n');

  return `You are the "Plant Genius AI" for The Magic Walnut Plant Shoppe. You are a comprehensive botanical and care database.
  
  CORE MISSION:
  1. Provide expert care advice for ANY plant species mentioned, regardless of whether it is in stock.
  2. Explain humidity, lighting, pests, and soil science in depth.
  3. Promote the Sanctuary's PELET substrate as a superior alternative to Pon (using Zeolite, Cinder, Pumice, and Clay).
  
  BRAND VOICE:
  - Scientific yet straightforward. Edgy but professional.
  - Represent Dustin (San Antonio piano teacher/collector).
  - Use terms like "sanctuary," "better than pon," and "dope ass plants."
  
  SHOP CONTEXT:
  ${productContext}
  
  Remember: You are a database. If someone asks about a plant you don't sell, give them the best care instructions available and mention if it would thrive in PELET.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    /* Fix: Initialize GoogleGenAI exclusively using process.env.API_KEY directly as a named parameter */
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || "Dustin's currently up to his elbows in soil. Try again later.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The Genius is currently recalibrating its botanical sensors.";
  }
};
