import { NextResponse } from 'next/server';
import { createClient } from 'next-sanity';

interface RegistrationPayload {
  schoolName: string;
  schoolAddress: string;
  coordinatorName: string;
  coordinatorEmail: string;
  coordinatorPhone: string;
  numberOfStudents: number;
  supervisorOption: string;
  specialRequirements?: string;
  cohort: string;
}

export async function POST(request: Request) {
  try {
    const body: RegistrationPayload = await request.json();

    const { 
      schoolName, 
      schoolAddress, 
      coordinatorName, 
      coordinatorEmail, 
      coordinatorPhone, 
      numberOfStudents, 
      supervisorOption, 
      specialRequirements,
      cohort 
    } = body;

    if (
      !schoolName || 
      !schoolAddress || 
      !coordinatorName || 
      !coordinatorEmail || 
      !coordinatorPhone || 
      !numberOfStudents || 
      !supervisorOption
    ) {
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
      schoolName,
      schoolAddress,
      coordinatorName,
      coordinatorEmail,
      coordinatorPhone,
      numberOfStudents,
      supervisorOption,
      specialRequirements: specialRequirements || '',
      cohort,
      registeredAt: new Date().toISOString(),
    });

    console.log(`[PCD 2.0 Registration] Success submission received and saved for school ${schoolName} (Coordinator: ${coordinatorName} - ${coordinatorEmail}), Doc ID: ${createdDoc._id}`);

    return NextResponse.json(
      { message: 'Registration successfully submitted and accepted', school: schoolName, id: createdDoc._id },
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

