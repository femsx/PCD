import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Validate inputs
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
    const token = process.env.SANITY_WRITE_TOKEN;

    if (!projectId || !token) {
      console.error('Sanity configurations missing for Contact API');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Initialize authenticated write client
    const writeClient = createClient({
      projectId,
      dataset,
      apiVersion: '2024-05-20',
      useCdn: false,
      token,
    });

    // Create contactSubmission document
    const createdDoc = await writeClient.create({
      _type: 'contactSubmission',
      name,
      email,
      phone: phone || undefined,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    });

    console.log(`[Contact Submission] Saved document in Sanity (ID: ${createdDoc._id})`);

    return NextResponse.json(
      { message: 'Inquiry successfully received and accepted', id: createdDoc._id },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Contact Submission API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing message' },
      { status: 500 }
    );
  }
}
