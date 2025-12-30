
import { GoogleGenAI, Type } from "@google/genai";
import { KNOWLEDGE_BASE } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        prompt: {
            type: Type.STRING,
            description: "The generated, optimized prompt text, ready to be copied.",
        },
        improvements: {
            type: Type.ARRAY,
            description: "An array of 3-5 concrete, actionable suggestions for how the user could refine or improve the prompt in the next iteration. Phrased as clear actions.",
            items: {
                type: Type.STRING,
            },
        },
    },
    required: ["prompt", "improvements"],
};


export async function generatePrompt(
    toolName: string, 
    userTask: string, 
    previousPrompt?: string, 
    selectedImprovements?: string[]
): Promise<{ prompt: string; improvements: string[] }> {
    
    const isIterative = previousPrompt && selectedImprovements && selectedImprovements.length > 0;

    const instruction = isIterative
        ? `You are an expert Prompt Engineering Architect. The user wants to refine an existing prompt for the AI tool: "${toolName}".
           
           Your Goal:
           1. Analyze the "Previous Prompt", the original "User's Task", and the "Selected Improvements".
           2. Consult the "Knowledge Base" below to understand the specific prompting strategies, strengths, and weaknesses of ${toolName}.
           3. Generate a SUPERIOR, professionally engineered prompt that incorporates the improvements and leverages the tool's specific capabilities (e.g., if it's a reasoning model like o1/R1, avoid 'step-by-step'; if it's Perplexity, focus on search queries).
           4. Provide a new list of advanced improvement suggestions for the next iteration.`
        : `You are an expert Prompt Engineering Architect. The user needs a high-performance prompt for the AI tool: "${toolName}".
           
           Your Goal:
           1. Analyze the "User's Task".
           2. Consult the "Knowledge Base" below for the specific prompting style of ${toolName} (e.g., Chain-of-thought for older models, constraint-based for reasoning models, specific context tags for Claude, etc.).
           3. Generate an optimized prompt that follows these best practices.
           4. Provide 3-5 actionable suggestions to make the prompt even better.`;

    const fullPrompt = `
You are a world-class prompt engineering expert.
Your output MUST ALWAYS be a valid JSON object matching the defined schema. 
Do not include any other text, explanations, or markdown formatting in your response.

**Instruction:**
${instruction}

${KNOWLEDGE_BASE}

--- INPUT DATA ---

Target AI Tool: ${toolName}
User's Task: "${userTask}"
${isIterative ? `\nPrevious Prompt: "${previousPrompt}"\nSelected Improvements: ${JSON.stringify(selectedImprovements)}` : ''}

--- RESPONSE (JSON ONLY) ---
`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: fullPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText);
        
        if (parsedResponse.prompt && Array.isArray(parsedResponse.improvements)) {
            return parsedResponse;
        } else {
            throw new Error("Invalid JSON structure received from API.");
        }

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error) {
             throw new Error(`Could not generate prompt. ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the prompt.");
    }
}
