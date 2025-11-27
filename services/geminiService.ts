import { GoogleGenAI, Type, Schema } from "@google/genai";
import { TodoItem } from "../types";

// Initialize Gemini
// NOTE: In a real production app, you might want to handle the API key more securely 
// or allow the user to input it if it's not in env. 
// For this demo, we assume process.env.API_KEY is available or we handle the missing key gracefully in the UI.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

const modelName = 'gemini-2.5-flash';

/**
 * Generates a list of structured tasks from a loose text description.
 */
export const generateTasksFromInput = async (input: string): Promise<Partial<TodoItem>[]> => {
  if (!apiKey) throw new Error("API Key is missing");

  const schema: Schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING, description: "The task description" },
        priority: { type: Type.STRING, description: "Priority level: high, medium, or low" }
      },
      required: ["text"],
    }
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Create a concise list of actionable tasks based on this request: "${input}". Return a JSON array.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "You are a helpful productivity assistant. Break down requests into clear, actionable todo items."
      }
    });

    const jsonStr = response.text || "[]";
    const parsed = JSON.parse(jsonStr);
    
    // Map to our internal format
    return parsed.map((item: any) => ({
      id: crypto.randomUUID(),
      text: item.text,
      completed: false,
      createdAt: Date.now()
    }));
  } catch (error) {
    console.error("Gemini Task Generation Error:", error);
    throw error;
  }
};

/**
 * Polishes and formats a raw note.
 */
export const polishNoteContent = async (content: string): Promise<string> => {
  if (!apiKey) throw new Error("API Key is missing");

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: content,
      config: {
        systemInstruction: "You are an expert editor. Improve the clarity, grammar, and formatting of the following note. Use Markdown for structure if applicable. Keep the tone professional but personal."
      }
    });

    return response.text || content;
  } catch (error) {
    console.error("Gemini Note Polish Error:", error);
    throw error;
  }
};
