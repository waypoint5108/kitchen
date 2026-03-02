
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getIngredientSubstitution = async (ingredient: string, recipeContext: string) => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `I'm making ${recipeContext}. What is a good substitute for ${ingredient}? Provide a brief explanation.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I couldn't find a substitution right now. Try checking a standard cooking chart.";
  }
};
