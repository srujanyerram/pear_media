import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "./constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const enhancePrompt = async (userPrompt: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are an expert prompt engineer. Transform the following simple request into a 50-word descriptive masterpiece including lighting, camera angle, and artistic style for an image generation model: "${userPrompt}"`,
  });
  return response.text || userPrompt;
};

export const generateImage = async (enhancedPrompt: string, aspectRatio: AspectRatio = "1:1"): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [{ text: enhancedPrompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio as any,
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};

export const analyzeImage = async (base64Image: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: "image/png",
            data: base64Image.split(",")[1],
          },
        },
        {
          text: "Analyze this image and provide a detailed prompt to generate a variation of it. Focus on the main subject, lighting, and artistic style.",
        },
      ],
    },
  });
  return response.text || "A variation of the uploaded image";
};
