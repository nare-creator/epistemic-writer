import Anthropic from '@anthropic-ai/sdk';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { content, lens } = await req.json();

    if (!content || !lens) {
      return new Response('Missing content or lens parameter', { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return new Response(
        'ANTHROPIC_API_KEY not configured. Please add it to your .env.local file.',
        { status: 500 }
      );
    }

    const anthropic = new Anthropic({
      apiKey: apiKey,
    });

    const prompt = `You are an epistemic analysis tool. Analyze the following content through the specified lens or perspective.

Content to analyze:
${content}

Lens/Perspective:
${lens}

Provide a thoughtful, detailed analysis from this perspective. Consider:
- What assumptions or biases might be present?
- What questions does this lens raise?
- What alternative interpretations emerge?
- What insights does this perspective reveal?

Keep your analysis insightful and constructive.`;

    const stream = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      stream: true,
    });

    const encoder = new TextEncoder();

    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta'
            ) {
              const text = event.delta.text;
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('Error in analyze API:', error);
    return new Response('Internal server error', { status: 500 });
  }
}
