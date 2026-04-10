import { OPENROUTER_MODEL } from "@/lib/model";

export async function POST(req: Request) {
  try {
    const { disease } = await req.json();
    const prompt = `Give a concise markdown report (max 100 words overall) explaining the plant disease: ${disease}. IMPORTANT: ONLY generate exactly these three topics in order:
### Cause of the problem
(Write a short paragraph about the cause)

### Symptoms
(Write a short paragraph about the symptoms)

### Cure/Treatments (chemical and organic)
- (Use bullet points for treatments)

Do not add introductions, conclusions, or any other topics. Search the internet for latest info.`;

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
          messages: [{ role: "user", content: prompt }],
          stream: true,
        }),
      },
    );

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
    console.error("Detail OpenRouter Error:", error);
    return new Response("Failed to fetch detail.", { status: 500 });
  }
}
