import { NextResponse } from 'next/server';

// Example type for incoming registration payload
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

    // 1. Basic validation
    const { fullName, schoolName, studentClass, email, phone, referral, cohort } = body;
    if (!fullName || !schoolName || !studentClass || !email || !phone) {
      return NextResponse.json(
        { error: 'Missing required registration fields' },
        { status: 400 }
      );
    }

    // Logging registration submission (in production, integrate with database/Sanity write token)
    console.log(`[PCD 2.0 Registration] Success submission received for ${fullName} (${email})`);

    /*
      ======================================================================
      OPTION A: Write to Sanity CMS (using a secure write-token client)
      ======================================================================
      To write back to Sanity, configure a write client in your environment:
      
      import { createClient } from '@sanity/client';
      
      const writeClient = createClient({
        projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
        apiVersion: '2024-05-20',
        token: process.env.SANITY_WRITE_TOKEN, // Secure server-only environment token
        useCdn: false, // Must be false to ensure immediate write access
      });

      await writeClient.create({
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
    */

    /*
      ======================================================================
      OPTION B: Send to an external SQL/NoSQL Database (e.g., PostgreSQL, Supabase, Prisma)
      ======================================================================
      
      import { prisma } from '@/lib/db';
      
      await prisma.registration.create({
        data: {
          fullName,
          schoolName,
          studentClass,
          email,
          phone,
          referral,
          cohort,
        }
      });
    */

    /*
      ======================================================================
      OPTION C: Trigger email notification / integrations (e.g., Resend, Mailchimp)
      ======================================================================
      
      await resend.emails.send({
        from: 'PCD Admissions <admissions@purposeandcareer.org>',
        to: email,
        subject: 'PCD 2.0 Registration Confirmation',
        react: <ConfirmationEmail studentName={fullName} cohort={cohort} />,
      });
    */

    return NextResponse.json(
      { message: 'Registration successfully submitted', student: fullName },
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
