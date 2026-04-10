import { NextResponse } from "next/server";
import { OPENROUTER_MODEL } from "@/lib/model";
import { FallbackResponseSchema } from "@/lib/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { image } = body;
    
    const prompt = `You are a fallback validator for a plant disease detection app. 
The primary model suspected this image does NOT contain a plant.
Analyze the image carefully:
1. Is it a plant or part of a plant?
2. If it IS a plant, classify its disease EXACTLY matching one of the allowed classes.
3. If it is NOT a plant, write a brief, witty, and creative comment (no markdown) identifying what the object actually is, saying something like "Hey that looks great but it's not a plant buddy."

You MUST return your response as a valid JSON object matching this exact schema:
{
  "isPlant": boolean,
  "className": string | null, // Must EXACTLY match one of the allowed classes if isPlant is true, else null.
  "comment": string | null // Provide witty comment if isPlant is false, else null.
}

Return ONLY raw JSON. No markdown code blocks.`;
    
    let contentParams: any[] = [{ type: "text", text: prompt }];
    
    if (image && typeof image === 'string') {
       contentParams.push({
         type: "image_url",
         image_url: { url: image }
       });
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        response_format: { type: "json_object" },
        messages: [{ role: "user", content: contentParams }]
      })
    });
    
    const data = await response.json();
    const messageContent = data.choices[0]?.message?.content || "{}";
    
    // Clean and parse
    let rawText = messageContent.replace(/```json/g, "").replace(/```/g, "").trim();
    const parsedData = FallbackResponseSchema.parse(JSON.parse(rawText));

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("OpenRouter Comment Error:", error);
    return NextResponse.json({ 
      isPlant: false, 
      className: null, 
      comment: "That item looks great, but it's not a plant! Please upload a valid leaf image." 
    });
  }
}
