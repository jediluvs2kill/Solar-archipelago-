import { GoogleGenAI, Type, Schema } from "@google/genai";
import { IslandLore } from '../types';

// Ensure API key is present; in a real app, handle this gracefully.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const modelId = "gemini-2.5-flash";

const loreSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    fantasyName: { type: Type.STRING, description: "A creative fantasy name for the island based on the planet's characteristics." },
    description: { type: Type.STRING, description: "A vivid paragraph describing the island's terrain, atmosphere, and mood." },
    biome: { type: Type.STRING, description: "The type of biome (e.g., Volcanic Wasteland, Crystal Tundra)." },
    inhabitants: { type: Type.STRING, description: "A brief description of hypothetical fantasy creatures or civilizations living there." },
    mystery: { type: Type.STRING, description: "A local legend or mystery associated with this island." },
    dangerLevel: { type: Type.STRING, description: "How dangerous this island is for a traveler (e.g., Low, Extreme)." },
  },
  required: ["fantasyName", "description", "biome", "inhabitants", "mystery", "dangerLevel"],
};

export const fetchIslandLore = async (planetName: string, scientificContext: string): Promise<IslandLore> => {
  if (!apiKey) {
    console.error("No API Key found");
    return {
        fantasyName: `${planetName} (Simulated)`,
        description: "The mists of the Aether obscure this island. (API Key missing)",
        biome: "Unknown",
        inhabitants: "Unknown",
        mystery: "Why is the API key missing?",
        dangerLevel: "None"
    };
  }

  try {
    const prompt = `
      You are a master fantasy cartographer and world-builder.
      Transform the real-world solar system planet "${planetName}" into a fantasy island location for a map called "The Solar Archipelago".
      
      Real Scientific Context: ${scientificContext}
      
      Your task:
      1. Create a fantasy name derived from its mythological or physical traits.
      2. Describe the terrain as if it were a landmass in a magical sea (The Aether).
      3. Base the biome on the planet's actual conditions (e.g., Venus = Acidic Jungle/Volcanoes, Pluto = Frozen Necropolis).
      
      Keep it atmospheric, mysterious, and engaging.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: loreSchema,
        systemInstruction: "You are a creative writer generating JSON content for a fantasy map application.",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini");
    }

    return JSON.parse(text) as IslandLore;

  } catch (error) {
    console.error("Error fetching lore:", error);
    // Fallback data in case of error
    return {
      fantasyName: `The Lost Isle of ${planetName}`,
      description: "The connection to the Aether is weak. The cartographers cannot discern the details of this landmass at the moment.",
      biome: "Uncharted",
      inhabitants: "Unknown",
      mystery: "Data link severed.",
      dangerLevel: "Unknown"
    };
  }
};
