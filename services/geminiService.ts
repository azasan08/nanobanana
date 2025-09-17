// Implements the Gemini API service for image generation and editing.
import { GoogleGenAI, Modality } from "@google/genai";
import { fileToGenerativePart } from '../utils/fileUtils';
import type { ApiPart } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateOrEditImage = async (
  prompt: string,
  imageFile: File | null,
  numberOfImages: number
): Promise<ApiPart[]> => {

  if (!prompt) {
    throw new Error("Prompt is required.");
  }

  // Image Editing
  if (imageFile) {
    const model = 'gemini-2.5-flash-image-preview';
    const imagePart = await fileToGenerativePart(imageFile);
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [imagePart, textPart]
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });
    
    const content = response.candidates?.[0]?.content;
    if (!content || !content.parts || content.parts.length === 0) {
        throw new Error("API returned an empty response.");
    }
    return content.parts as ApiPart[];
  } 
  // Image Generation
  else {
    const model = 'imagen-4.0-generate-001';
    
    const response = await ai.models.generateImages({
      model,
      prompt,
      config: {
        numberOfImages,
        outputMimeType: 'image/png',
        aspectRatio: '1:1',
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
        throw new Error("API did not generate any images.");
    }

    // Convert the response to the ApiPart format
    return response.generatedImages.map(img => ({
        inlineData: {
            mimeType: 'image/png',
            data: img.image.imageBytes,
        }
    }));
  }
};
