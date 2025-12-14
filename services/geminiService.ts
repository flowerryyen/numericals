import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateExplanation = async (topic: string, context: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are an expert professor in Numerical Methods. 
      Explain the concept of "${topic}" in the context of "${context}".
      
      Keep the explanation clear, concise, and suitable for an engineering student. 
      Use bullet points for key steps if applicable. 
      Format mathematical formulas clearly using standard text representation where possible or simplified ASCII math.
      `,
    });
    return response.text || "No explanation generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while contacting the AI tutor.";
  }
};

export const solveProblem = async (problem: string, method: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `You are an expert numerical methods calculator.
      The user wants to solve the following problem: "${problem}"
      Using the method: "${method}".
      
      Provide a step-by-step solution showing iterations if applicable.
      State the final answer clearly.
      `,
      config: {
        thinkingConfig: { thinkingBudget: 4096 }
      }
    });
    return response.text || "No solution generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while solving the problem.";
  }
};