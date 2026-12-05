import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Completed and ongoing survey, GIS, structural and land advisory projects by Shaclau Enterprise Ltd across Trans-Nzoia, Bomet, Turkana and beyond.',
  alternates: { canonical: '/projects' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
