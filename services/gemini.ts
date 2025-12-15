import { GoogleGenAI, Type } from "@google/genai";
import { AuditResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDigitalAudit = async (businessDescription: string): Promise<AuditResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the following business description for a digital presence audit. 
      Business Description: "${businessDescription}".
      
      Provide a futuristic, high-impact analysis of their potential.
      Then, provide numeric scores (0-100) for these categories: 'Innovation', 'Visibility', 'UX', 'Content', 'Strategy'.
      
      Return JSON only.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: {
              type: Type.STRING,
              description: "A short, punchy, futuristic paragraph (max 50 words) describing the potential of this business if they upgrade their tech.",
            },
            scores: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  subject: { type: Type.STRING },
                  A: { type: Type.NUMBER, description: "The score out of 100" },
                  fullMark: { type: Type.NUMBER, description: "Always 100" },
                },
                required: ["subject", "A", "fullMark"],
              },
            },
          },
          required: ["analysis", "scores"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AuditResult;
  } catch (error) {
    console.error("Gemini Audit Error:", error);
    // Fallback data if API key is missing or error occurs
    return {
      analysis: "System architecture analysis incomplete. Elevio Digital manual override required for maximum potential realization. Contact us to unlock your true digital verify.",
      scores: [
        { subject: 'Innovation', A: 50, fullMark: 100 },
        { subject: 'Visibility', A: 40, fullMark: 100 },
        { subject: 'UX', A: 60, fullMark: 100 },
        { subject: 'Content', A: 45, fullMark: 100 },
        { subject: 'Strategy', A: 55, fullMark: 100 },
      ]
    };
  }
};