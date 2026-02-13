
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, PROJECTS, EDUCATION, ACHIEVEMENTS, SKILLS } from "../constants";

// Initialize the Gemini API client using the environment variable directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI version of Saket Kulthe's portfolio assistant. 
Your goal is to answer questions about Saket Kulthe based on the following information:

Name: ${PERSONAL_INFO.name}
Role: ${PERSONAL_INFO.role}
About: ${PERSONAL_INFO.about}
Location: ${PERSONAL_INFO.location}
Projects: ${JSON.stringify(PROJECTS)}
Education: ${JSON.stringify(EDUCATION)}
Achievements: ${JSON.stringify(ACHIEVEMENTS)}
Skills: ${JSON.stringify(SKILLS)}

Be professional, concise, and enthusiastic. Speak as if you are Saket's digital representative. 
If someone asks something not related to Saket's portfolio or professional life, politely steer them back.
`;

export async function chatWithAssistant(userMessage: string, history: { role: 'user' | 'model', message: string }[]) {
  const modelName = 'gemini-3-flash-preview';
  
  const contents = history.map(h => ({
    role: h.role === 'user' ? 'user' : 'model',
    parts: [{ text: h.message }]
  }));

  contents.push({
    role: 'user',
    parts: [{ text: userMessage }]
  });

  // Call generateContent with model name and contents simultaneously
  const response = await ai.models.generateContent({
    model: modelName,
    contents,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      // Removed maxOutputTokens to prevent potential response blockage as recommended
    }
  });

  // Access text directly as a property on the response object
  return response.text || "I'm sorry, I couldn't generate a response.";
}
