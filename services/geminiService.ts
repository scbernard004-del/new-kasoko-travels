
import { GoogleGenAI } from "@google/genai";

const getClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.warn("API Key not found. AI features will mock response.");
        return null;
    }
    return new GoogleGenAI({ apiKey });
};

export const generateMarketingContent = async (topic: string, type: 'blog' | 'description'): Promise<string> => {
    const client = getClient();
    
    if (!client) {
        return `[Mock AI Output] Karibu! Imagine a breathtaking journey through ${topic}. Tanzania's beauty awaits your discovery. Configure your API key to see real, personalized AI content.`;
    }

    try {
        const response = await client.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: type === 'blog' 
                ? `Write a professional, inspiring travel blog post intro for a premium agency called "Tanzania Travels". Topic: ${topic}. Focus on authenticity and luxury.`
                : `Write a compelling destination summary for ${topic} in Tanzania. Use sensory language and highlight why it's a must-visit.`,
        });

        return response.text || "No content generated.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Error generating content. Please try again later.";
    }
};

export const editImageWithGemini = async (imageBase64: string, mimeType: string, prompt: string): Promise<string | null> => {
    const client = getClient();
    if (!client) return null;

    try {
        const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    { inlineData: { mimeType, data: cleanBase64 } },
                    { text: prompt }
                ]
            }
        });

        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData?.data) {
                    return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
                }
            }
        }
        return null;
    } catch (error) {
        console.error("Gemini Image Edit Error:", error);
        throw error;
    }
};
