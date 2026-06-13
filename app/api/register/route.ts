import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

interface RegistrationPayload {
  fullName: string;
  schoolName: string;
  studentClass: string;
  email: string;
  phone: string;
  referral: string;
  cohort: string;
}

export async function POST(request: Request) {
  try {
    const body: RegistrationPayload = await request.json();

    const { fullName, schoolName, studentClass, email, phone, referral, cohort } = body;
    if (!fullName || !schoolName || !studentClass || !email || !phone) {
      return NextResponse.json(
        { error: 'Missing required registration fields' },
        { status: 400 }
      );
    }

    const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
    const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
    const token = process.env.SANITY_WRITE_TOKEN;

    if (!projectId || !token) {
      console.error('Sanity configurations missing for Registration API');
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

    // Save registration to Sanity CMS
    const createdDoc = await writeClient.create({
      _type: 'registration',
      fullName,
      schoolName,
      studentClass,
      email,
      phone,
      referral,
      cohort,
      registeredAt: new Date().toISOString(),
    });

    console.log(`[PCD 2.0 Registration] Success submission received and saved for ${fullName} (${email}), Doc ID: ${createdDoc._id}`);

    return NextResponse.json(
      { message: 'Registration successfully submitted and accepted', student: fullName, id: createdDoc._id },
      { status: 200 }
    );
  } catch (error) {
    console.error('Registration API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing registration' },
      { status: 500 }
    );
  }
}

