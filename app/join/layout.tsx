import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Join the Movement',
  description: 'Apply to follow The Blueprint Series, become a PCD Representative or volunteer for PCD 2.0.',
  alternates: { canonical: '/join' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
