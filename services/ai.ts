
import { GoogleGenAI } from "@google/genai";
import { DrawingStyle } from "../types";

const getBase64Data = (dataUrl: string) => {
  return dataUrl.split(',')[1];
};

export const generateMagicArt = async (drawingDataUrl: string, style: DrawingStyle, customPrompt?: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  let styleDescription = "";
  if (style === 'Custom' && customPrompt) {
    styleDescription = `Transform this drawing into: ${customPrompt}. Keep it child-friendly, colorful, and playful.`;
  } else {
    switch (style) {
      case 'Cartoon':
        styleDescription = "A cheerful, high-quality 3D cartoon Pixar style render. Vibrant colors, soft lighting, cute characters.";
        break;
      case 'Fairy Tale':
        styleDescription = "A whimsical watercolor fairy tale illustration. Soft textures, magical glowing dust, storybook style.";
        break;
      case 'Space':
        styleDescription = "A cool space adventure scene. Neon stars, colorful planets, futuristic but friendly.";
        break;
      case 'Animal World':
        styleDescription = "A cute and lush animal world. Fluffy fur textures, friendly wild animals, vibrant forest background.";
        break;
      case 'Fantasy':
        styleDescription = "A magical fantasy world. Epic floating islands, gentle dragons, sparkling crystals.";
        break;
      default:
        styleDescription = "A professional, beautiful, child-friendly illustration.";
    }
  }

  const systemInstruction = "You are a magical AI artist for children. You transform simple sketches into beautiful, high-quality art while strictly preserving the main shapes and arrangement of the original drawing. NO realistic human faces, NO scary elements, NO dark themes. Keep it joyful, vibrant, and safe for kids.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: getBase64Data(drawingDataUrl),
              mimeType: 'image/png',
            },
          },
          {
            text: `Please transform this drawing using this style: ${styleDescription}`,
          },
        ],
      },
      config: {
        systemInstruction: systemInstruction,
        imageConfig: {
          aspectRatio: "4:3"
        }
      }
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No magic image returned!");
  } catch (error) {
    console.error("AI Generation Error:", error);
    throw error;
  }
};

export const generateOutline = async (text: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = "You are a coloring book artist for children. Create a VERY simple, thick black and white line art outline of the subject requested. White background only. No shading, no gray, no complex details. Just clear black lines for a 4-year-old to color in.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: `Draw a coloring page outline of: ${text}`,
      config: {
        systemInstruction: systemInstruction,
        imageConfig: {
          aspectRatio: "4:3"
        }
      }
    });

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No outline returned!");
  } catch (error) {
    console.error("Outline Error:", error);
    throw error;
  }
};
