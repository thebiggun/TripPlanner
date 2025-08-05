import { NextRequest, NextResponse } from 'next/server';
import { InferenceClient } from '@huggingface/inference';

interface RequestBody {
  location: string;
  days: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: RequestBody = await request.json();
    const { location, days } = body;

    // Input validation
    if (!location || !days || days < 1 || days > 30) {
      return NextResponse.json(
        { error: 'Invalid input. Location is required and days must be between 1 and 30.' },
        { status: 400 }
      );
    }

    const apiToken = process.env.HUGGING_FACE_API_TOKEN;
    if (!apiToken) {
      return NextResponse.json(
        { error: 'Hugging Face API token not configured' },
        { status: 500 }
      );
    }

    const prompt = `Create a detailed ${days}-day travel itinerary for ${location}. Include day-by-day breakdown with morning activities, afternoon activities, evening activities, dining recommendations, transportation tips, estimated costs, and local insights. Make it practical and engaging for tourists.`;

    const client = new InferenceClient(apiToken);
    const chatCompletion = await client.chatCompletion({
      provider: 'together',
      model: 'mistralai/Mistral-7B-Instruct-v0.3',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = chatCompletion.choices[0]?.message?.content?.trim() || '';

    if (!content) {
      return NextResponse.json(
        { error: 'No itinerary generated. Try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ itinerary: content });

  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate itinerary. Please try again later.' },
      { status: 500 }
    );
  }
}
