import OpenAI from "openai";
import { env } from "../../lib/env";

const client = new OpenAI({
    apiKey: env.OPENAI_API_KEY
})

type LLMParsedSummary = {
    tlDr: string;
    actionItems: string[];
    sentiment: string;
}

export async function generateSummary(text: string): Promise<LLMParsedSummary> {
    const prompt = `
    Summarize the following notes into strict JSON with this shape:
    {
        "tlDr": "string (3 sentences max)",
        "actionItems": ["array of action items"],
        "sentiment": "positive" | "neutral" | "negative"
    }
    
    Notes: ${text}
    `;
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{role: "user", content: prompt}],
        temperature: 0
    })

    const firstChoice = response.choices && response.choices.length > 0 ? response.choices[0] : undefined;
    const content = firstChoice?.message?.content ?? "{}";


    try {
        return JSON.parse(content)
    } catch {
        throw new Error("LLM output could not be parsed")
    }
}
