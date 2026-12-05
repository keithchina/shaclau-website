import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact us',
  description:
    'Request a survey quote or consultation. Visit us at Ambwere Plaza, Kitale, call +254 759 388 987 or email shaclaultd@gmail.com.',
  alternates: { canonical: '/contact' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
