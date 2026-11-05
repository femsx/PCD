import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), '.next-blueprints-store.json');

interface SubmittedBlueprint {
  referenceCode: string;
  studentName: string;
  lifeStage: string;
  primaryStream: string;
  secondaryStream: string;
  selectedSpheres: string[];
  favoritePaths: string[];
  sdgMissions: string[];
  topHabit: string;
  submittedAt: string;
}

function readBlueprints(): SubmittedBlueprint[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Could not read blueprints store:', err);
  }
  return [];
}

function writeBlueprints(items: SubmittedBlueprint[]) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not write blueprints store:', err);
  }
}

export async function GET() {
  const items = readBlueprints();
  return NextResponse.json({ count: items.length, blueprints: items.slice(0, 50) });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const studentName = (body.studentName || 'Young Explorer').trim();
    const referenceCode = `PCD-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString().slice(-4)}`;

    const entry: SubmittedBlueprint = {
      referenceCode,
      studentName,
      lifeStage: body.lifeStage || 'senior_school',
      primaryStream: body.primaryStream || '',
      secondaryStream: body.secondaryStream || '',
      selectedSpheres: Array.isArray(body.selectedSpheres) ? body.selectedSpheres : [],
      favoritePaths: Array.isArray(body.favoritePaths) ? body.favoritePaths : [],
      sdgMissions: Array.isArray(body.sdgMissions) ? body.sdgMissions : [],
      topHabit: body.topHabit || '',
      submittedAt: new Date().toISOString(),
    };

    const existing = readBlueprints();
    writeBlueprints([entry, ...existing.slice(0, 199)]);

    return NextResponse.json({
      ok: true,
      referenceCode,
      message: `Awesome job, ${studentName}! Your Personal Direction Blueprint has been saved with Reference Code ${referenceCode}. You can share this code or your printed PDF with your PCD Mentor, teacher, or parents!`,
    });
  } catch {
    return NextResponse.json(
      { error: 'Could not save blueprint right now. You can still Print/Save as PDF or Download your file!' },
      { status: 500 },
    );
  }
}
