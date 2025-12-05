
import { GoogleGenAI, Type } from "@google/genai";
import { AdRequest, AdResult, AdFormat } from "../types";

export const generateAdContent = async (request: AdRequest): Promise<AdResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-2.5-flash";
  
  let formatInstructions = "";
  switch (request.format) {
    case 'Email':
        formatInstructions = "Format as an Email. Headline is the Subject Line. Body is the email content (keep it concise).";
        break;
    case 'Video Script':
        formatInstructions = "Format as a Short Video Script (15-30s). Use the 'Body' field to write the script with Scene cues (e.g., [Visual]: ... [Audio]: ...).";
        break;
    case 'Twitter':
        formatInstructions = "Format as a Tweet/X Post. Headline: A short, catchy phrase or hashtag hook. Body: The tweet content (max 280 chars, include hashtags). CTA: Short link text.";
        break;
    case 'Facebook Feed':
        formatInstructions = "Format as a Facebook Feed Ad. Headline: The bold Link Headline that appears below the image. Body: The Primary Text that appears above the image (conversational, engaging). CTA: Button text.";
        break;
    case 'Facebook Story':
        formatInstructions = "Format as a Facebook Story Ad. Headline: Main text overlay. Body: Short supporting text. CTA: Swipe up text.";
        break;
    case 'Instagram':
    default:
        formatInstructions = "Format as an Instagram Post. Headline: First line of caption (hook). Body: The rest of the caption with emojis and hashtags.";
  }

  const prompt = `
    You are an expert marketing copywriter.
    Product: ${request.productName}
    Description: ${request.description}
    Target Audience: ${request.targetAudience}
    Tone: ${request.tone}
    Format: ${request.format}
    
    ${formatInstructions}

    Create a compelling ad with:
    1. Headline: ${request.format === 'Email' ? 'Subject Line' : 'Main Hook/Headline'}
    2. Body: ${request.format === 'Video Script' ? 'Script with visual/audio cues' : 'Main ad text'}
    3. CTA: Call to Action button text or URL.
    4. Image Prompt: Describe the visual scene (or storyboard frame for video) in high detail for an AI image generator.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING },
            body: { type: Type.STRING },
            cta: { type: Type.STRING },
            imagePrompt: { type: Type.STRING },
          },
          required: ["headline", "body", "cta", "imagePrompt"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No text generated");
    
    return JSON.parse(text) as AdResult;
  } catch (error) {
    console.error("Error generating ad content:", error);
    throw error;
  }
};

export const generateAdImage = async (imagePrompt: string, format: AdFormat): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    let aspectRatio: "1:1" | "16:9" = "1:1";
    
    // Facebook link ads, Twitter cards, and Video scripts use landscape (approx 16:9 for 1.91:1)
    if (['Video Script', 'Email', 'Facebook Feed', 'Twitter'].includes(format)) {
        aspectRatio = "16:9";
    }
    // Facebook Story requested as 1:1, Instagram is 1:1

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: imagePrompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio, 
          }
        },
      });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            return part.inlineData.data;
        }
    }
    throw new Error("No image data returned");

  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const generateSyntheticAudience = async (productDescription: string): Promise<string> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const model = "gemini-2.5-flash";
    const prompt = `
      Based on this product description: "${productDescription}",
      generate a detailed persona description for the ideal target audience.
      Include their age range, interests, pain points, and values.
      Keep it under 50 words.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text || "Could not generate audience.";
    } catch (e) {
        console.error(e);
        return "Tech-savvy individuals looking for innovation.";
    }
}
