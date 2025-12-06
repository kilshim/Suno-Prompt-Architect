import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ManualOptions, GenerationMode } from "../types";

const processFileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const generateMusicPrompt = async (
  mediaFile: File,
  mode: GenerationMode,
  options?: ManualOptions,
  userApiKey?: string
): Promise<string> => {
  // Use user provided key first, then env key.
  const apiKey = userApiKey || process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key is missing. Please enter your Gemini API Key in the settings.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const base64Data = await processFileToBase64(mediaFile);
  const mimeType = mediaFile.type;
  const isVideo = mimeType.startsWith('video/');

  const systemInstruction = `
    You are an expert music prompt engineer for Suno AI (v3.5/v4). 
    Your goal is to create high-quality, descriptive text prompts (in English) for music generation based on visual content (Video or Image).
    
    Suno AI prompts work best with:
    1. A style/genre description (e.g., "Atmospheric Lo-Fi Hip Hop").
    2. Specific instruments (e.g., "Dusty drums, grand piano, vinyl crackle").
    3. Mood descriptors (e.g., "Nostalgic, calm, studying").
    4. Technical tags (e.g., "BPM 85, minor key").
    
    Output Format (JSON):
    {
      "title": "A short creative title for the track (In Korean)",
      "prompt": "The main detailed prompt string to paste into Suno (Must be in ENGLISH). Limit to 200 characters for best results.",
      "tags": ["tag1", "tag2", "tag3"],
      "explanation": "A one sentence explanation of why this fits the media (In Korean).",
      "lyricsTopic": "If not instrumental, suggest a short topic or theme for lyrics (In Korean). If instrumental, leave empty."
    }
    
    Ensure the JSON is valid. Do not include markdown code blocks.
  `;

  let promptText = "";

  if (mode === GenerationMode.AUTO) {
    promptText = `
      Analyze this ${isVideo ? 'video' : 'image'} deeply. 
      ${isVideo ? 
        'Pay attention to Visual Rhythm (fast/slow editing), Emotion, Motion, and Audio atmosphere if implied.' : 
        'Pay attention to Color Palette, Composition, Lighting, Scenery, and implied Story.'
      }
      
      Based on this, generate the PERFECT Suno AI music prompt (In English) that acts as a background score.
      The music should enhance the visual experience.
    `;
  } else {
    // Manual Mode
    const { genre, mood, tempo, instruments, customContext, isInstrumental } = options || {};
    promptText = `
      Analyze this ${isVideo ? 'video' : 'image'}. The user wants a track with specific constraints:
      
      User Constraints:
      - Genre: ${genre || "Any fitting"}
      - Mood: ${mood || "Any fitting"}
      - Tempo: ${tempo || "Any fitting"}
      - Instruments: ${instruments || "As appropriate"}
      - Type: ${isInstrumental ? "Instrumental (No Vocals)" : "Song with Vocals"}
      - Additional Context: ${customContext || "None"}
      
      Task:
      Combine the user's constraints with your visual analysis to create a cohesive Suno AI prompt. 
      If the user's genre conflicts with the image, prioritize the USER's genre but use the image for mood/instruments details.
      The final 'prompt' field MUST include keywords like "Instrumental" if requested.
    `;
  }

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: mimeType,
            data: base64Data,
          },
        },
        { text: promptText },
      ],
    },
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
    },
  });

  return response.text || "{}";
};