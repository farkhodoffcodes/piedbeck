import { GoogleGenAI } from "@google/genai";

// Initialize the client. 
// Note: In a real app, ensure process.env.API_KEY is set.
// For this demo, we assume it might not be present and handle errors gracefully.
const apiKey = process.env.API_KEY || ''; 

let ai: GoogleGenAI | null = null;
if (apiKey) {
    ai = new GoogleGenAI({ apiKey });
}

export const generateChatResponse = async (prompt: string): Promise<string> => {
  if (!ai) {
    return "I'm currently disconnected from the AI brain (API Key missing). But I'd love to design your slides! Contact us at hello@piedeck.com.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
            role: 'user',
            parts: [
                { text: "You are the mascot 'Pie', a helpful, energetic, retro-cartoon character for a presentation design agency called Piedeck. Keep answers short, punchy, and use presentation puns. Answer this: " + prompt }
            ]
        }
      ],
    });

    return response.text || "Oops! I dropped my cue cards. Try again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "My slide projector jammed! (Error connecting to AI)";
  }
};