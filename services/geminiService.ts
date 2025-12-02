import { GoogleGenAI, Chat } from "@google/genai";
import { BOOK_CONTEXT } from "../bookContent";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

export const initializeChat = (apiKey: string) => {
  // Use process.env.API_KEY if available (preferred), otherwise use passed apiKey
  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY || apiKey });
  
  // We strictly use the chat model for a conversational flow
  const chat = genAI.chats.create({
    model: "gemini-2.5-flash", 
    config: {
      temperature: 0.7,
      systemInstruction: BOOK_CONTEXT,
    },
  });
  
  chatSession = chat;
  return chat;
};

export const sendMessage = async (message: string, apiKey: string): Promise<string> => {
  if (!chatSession) {
    initializeChat(apiKey);
  }

  if (!chatSession) {
    throw new Error("Failed to initialize chat session.");
  }

  try {
    const response = await chatSession.sendMessage({
      message: message,
    });
    
    return response.text || "I remain in silence, waiting for your inner voice.";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};