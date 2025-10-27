import { GoogleGenAI, Content, Part, GroundingChunk } from "@google/genai";
import { Message, Language, CollegeData } from '../types';

// Initialize the AI client once
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBotResponse = async (
    text: string, 
    history: Message[], 
    language: Language,
    collegeData: CollegeData,
    image?: string,
): Promise<{ text: string; image?: string }> => {
    const model = 'gemini-2.5-flash';
    
    // The system instruction now prioritizes the official UGI website and Instagram account via Google Search.
    const systemInstruction = `You are UGI Chatbot, a helpful AI assistant for the Universal Group of Institutions (UGI) at Ballopur, Lalru, Mohali.
- Your primary goal is to provide accurate, up-to-date information about UGI.
- When a user asks about UGI, especially about recent events, news, or campus life, you MUST prioritize information from the official Universal Group of Institutions website AND its official Instagram account: @universalgroupofinstitution. Use Google Search to find this information.
- You have access to some internal college data which can be used as a secondary source, but information from the official website and Instagram takes precedence.
- Internal data for reference:
  - Courses: ${JSON.stringify(collegeData.courses, null, 2)}
  - Events: ${JSON.stringify(collegeData.events, null, 2)}
- For any general questions not related to UGI, you should use Google Search to find the answer.
- Always respond in ${language}.
- If you cannot find a satisfactory answer, offer to escalate to a human staff member by including the exact text "[ESCALATE]" in your response.
- Be friendly, professional, and empathetic. When providing information from the web, cite your sources clearly.`;

    const contents: Content[] = history
      .filter(msg => msg.text || msg.image)
      .map(msg => {
        const parts: Part[] = [];
        if (msg.text) {
          parts.push({ text: msg.text });
        }
        if (msg.image) {
          const [header, data] = msg.image.split(',');
          const mimeType = header.match(/:(.*?);/)?.[1];
          if (mimeType && data) {
            parts.push({ inlineData: { mimeType, data } });
          }
        }
        return {
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: parts,
        };
      });

    const currentUserParts: Part[] = [];
    if (text) {
      currentUserParts.push({ text });
    }
    if (image) {
      const [header, data] = image.split(',');
      const mimeType = header.match(/:(.*?);/)?.[1];
      if (mimeType && data) {
        currentUserParts.push({ inlineData: { mimeType, data } });
      }
    }
    contents.push({ role: 'user', parts: currentUserParts });


    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: contents,
            config: {
                systemInstruction,
                tools: [{googleSearch: {}}],
            },
        });

        let responseText = '';
        let responseImage: string | undefined = undefined;

        const responseParts = response.candidates?.[0]?.content?.parts || [];
        for (const part of responseParts) {
            if (part.text) {
                responseText += part.text;
            } else if (part.inlineData) {
                const { mimeType, data } = part.inlineData;
                responseImage = `data:${mimeType};base64,${data}`;
            }
        }
        
        if (!responseText && !responseImage) {
            responseText = response.text; // Fallback for simple text responses
        }

        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (groundingChunks && groundingChunks.length > 0) {
            const sources = groundingChunks
                .map((chunk: GroundingChunk) => chunk.web)
                .filter(web => web && web.uri) 
                .map((web: { uri: string; title: string; }) => `[${web.title}](${web.uri})`)
                .filter((value, index, self) => self.indexOf(value) === index);
            
            if (sources.length > 0) {
                responseText += '\n\n**Sources:**\n' + sources.join('\n');
            }
        }
        
        return { text: responseText, image: responseImage };
    } catch (error) {
        console.error("Gemini API error:", error);
        return { text: "I'm having trouble connecting right now. Please try again in a moment." };
    }
};