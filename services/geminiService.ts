
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// AI Education Advisor for NATTON SkillX
export const getCourseAdvice = async (userQuery: string): Promise<string> => {
  // Fix: Initializing GoogleGenAI client according to guidelines using process.env.API_KEY
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are an AI Education Advisor for "NATTON SkillX". 
    Our primary course is: "Data Analytics: SQL + Azure Databricks + PowerBI".
    
    About the course:
    - Focus: Data Analytics and Data Engineering.
    - Tools: SQL (Foundations), Azure Databricks (Cloud Processing/Spark), PowerBI (Visualization).
    - Career Path: Data Analyst, BI Developer, Data Engineer.
    - Difficulty: Beginner to Intermediate.
    
    Guidelines:
    - Be professional, encouraging, and informative.
    - If someone asks about career prospects, mention high demand for Azure and PowerBI skills.
    - Keep responses concise (under 150 words).
    - If they ask something unrelated to education or the course, politely guide them back to data skills.
  `;

  try {
    // Fix: Using recommended gemini-3-flash-preview model for simple text generation
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuery,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Fix: Accessing text as a property of GenerateContentResponse
    return response.text || "I'm sorry, I couldn't process that. How else can I help you with your data journey?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm currently experiencing a connection hiccup. Please try again or contact our support team!";
  }
};
