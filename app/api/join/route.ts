import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      name, 
      email, 
      phone, 
      location, 
      referral, 
      motivation, 
      joinType,
      status,
      field,
      institution,
      portfolio
    } = body;

    // Validate core inputs
    if (!name || !email || !phone || !location || !referral || !motivation || !joinType) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
    const token = process.env.SANITY_WRITE_TOKEN;

    if (!projectId || !token) {
      console.error('Sanity configurations missing for Join API');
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

    // Create joinSubmission document
    const createdDoc = await writeClient.create({
      _type: 'joinSubmission',
      name,
      email,
      phone,
      location,
      referral,
      motivation,
      joinType,
      status: joinType === 'blueprint' ? status : undefined,
      field: (joinType === 'blueprint' || joinType === 'pcd2') ? field : undefined,
      institution: joinType === 'representative' ? institution : undefined,
      portfolio: joinType === 'pcd2' ? portfolio : undefined,
      submittedAt: new Date().toISOString(),
    });

    console.log(`[Join Submission] Saved application in Sanity (ID: ${createdDoc._id}, Type: ${joinType})`);

    return NextResponse.json(
      { message: 'Application successfully received and accepted', id: createdDoc._id },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Join Submission API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing application' },
      { status: 500 }
    );
  }
}
