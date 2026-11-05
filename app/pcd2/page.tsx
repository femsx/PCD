import React from 'react';
import { getPcdEventConfig } from '@/sanity/lib/client';
import Pcd2RegistrationClient from './Pcd2RegistrationClient';
import { Metadata } from 'next';

export const revalidate = 60; // Revalidate page every 60 seconds so Sanity changes go live

export const metadata: Metadata = {
  title: { absolute: 'PCD 2.0 Registration | Built On Purpose' },
  description: 'Register for PCD 2.0: Themed Built On Purpose. A faith-first equipping experience for secondary students and young adults.',
};

export default async function Pcd2RegistrationPage() {
  const config = await getPcdEventConfig();
  return <Pcd2RegistrationClient config={config} />;
}
