
import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available in the environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
    console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function generateSummary(digest: string): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [{ parts: [{ text: digest }] }],
            config: {
                systemInstruction: "You are an expert software architect. Based on the provided repository digest, write a concise but detailed summary of this project. Explain its core purpose, the main technologies it uses (like Cloudflare Workers, R2, AI Gateway, Durable Objects), its overall architecture, and what kind of applications it's designed to build. Format the response using markdown.",
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for summary:", error);
        throw new Error("Failed to generate summary from AI. Please check your API key and network connection.");
    }
}

export async function generateCodeExplanation(fileName: string, code: string): Promise<string> {
    const userQuery = `File: ${fileName}\n\n${code}`;
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [{ parts: [{ text: userQuery }] }],
            config: {
                systemInstruction: "You are an expert code reviewer. Explain the following code snippet in simple but technical terms. Describe its purpose, what the main functions or classes do, and how it likely interacts with other parts of the application. Use markdown for formatting, including code blocks for specific parts of the code you refer to.",
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for code explanation:", error);
        throw new Error("Failed to generate code explanation from AI. Please check your API key and network connection.");
    }
}
