import { OPENROUTER_MODEL } from "@/lib/model";

export async function POST(req: Request) {
  try {
    const { disease, messages } = await req.json();

    const systemPrompt = `You are a specialized AgroVision AI assistant. You must ONLY answer questions related to the plant disease: ${disease}. If the user asks about other topics, politely decline and instruct them to ask about ${disease} or plant care in general. Keep answers concise.`;

    const apiMessages = [
      { role: "system", content: systemPrompt },
      ...messages,
    ];

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: OPENROUTER_MODEL,
          messages: apiMessages,
          stream: true,
        }),
      },
    );

    console.log(response);

    if (!response.body) throw new Error("No response body");

    const customStream = new ReadableStream({
      async start(controller) {
        const reader = response.body!.getReader();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith("data: ")) continue;

            const dataStr = trimmed.replace(/^data: /, "");
            if (dataStr === "[DONE]") {
              return controller.close();
            }

            try {
              const parsed = JSON.parse(dataStr);
              const text = parsed.choices[0]?.delta?.content || "";
              if (text) controller.enqueue(encoder.encode(text));
            } catch (e) {}
          }
        }
        controller.close();
      },
    });

    return new Response(customStream, {
      headers: { "Content-Type": "text/plain" },
    });
  } catch (error) {
    console.error("Chat OpenRouter Error:", error);
    return new Response("Failed to fetch chat.", { status: 500 });
  }
}
