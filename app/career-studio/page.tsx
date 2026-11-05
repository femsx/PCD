import React from 'react';
import { Metadata } from 'next';
import CareerStudioClient from './CareerStudioClient';

export const metadata: Metadata = {
  title: 'Career Discovery Studio | Vocational Assessments, Roadmaps & Alignment Labs',
  description:
    'Interactive PCD Career Discovery & Direction companion app featuring RIASEC vocational assessments, choice-paralysis alignment labs, a 1-to-3 year strategic roadmap, work-style explorers, and reflection journals.',
  alternates: { canonical: '/career-studio' },
};

export default function CareerStudioPage() {
  return <CareerStudioClient />;
}
