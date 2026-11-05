import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const source = typeof body?.source === 'string' ? body.source.slice(0, 50) : undefined;

    if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
    const token = process.env.SANITY_WRITE_TOKEN;

    if (!projectId || !token) {
      console.error('Sanity configurations missing for Newsletter API');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    const writeClient = createClient({
      projectId,
      dataset,
      apiVersion: '2024-05-20',
      useCdn: false,
      token,
    });

    // Deterministic ID makes the signup idempotent (no duplicate subscribers)
    const docId = `newsletter-${Buffer.from(email).toString('hex')}`;

    await writeClient.createIfNotExists({
      _id: docId,
      _type: 'newsletterSubscriber',
      email,
      source,
      subscribedAt: new Date().toISOString(),
    });

    return NextResponse.json({ message: 'Subscribed successfully' }, { status: 200 });
  } catch (error) {
    console.error('Newsletter API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error while subscribing' },
      { status: 500 }
    );
  }
}
