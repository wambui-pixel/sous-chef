import { streamText } from "ai"
import { google } from '@ai-sdk/google'

export async function POST(req: Request) {
    const { prompt } = await req.json();
    console.log("prompt", prompt);

    try {
        const result = streamText({
            model: google('gemini-2.0-flash-001'),
            system: 'You are a helpful chef. Create a recipe based on the user ingredients.',
            prompt,
        });

        return new Response(result.textStream, {
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
    } catch (error) {
        console.error("Error in API route:", error);
        return new Response("Failed to generate response", { status: 500 });
    }
}
