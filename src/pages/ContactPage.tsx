import { useEffect } from 'react';
import { PrismaContact } from '../components/prisma/PrismaContact';
import { applyPageSeo } from '../lib/seo';

export function ContactPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'Contact — NicheSynthesis',
      description:
        'Start a project with NicheSynthesis. Reach us directly on WhatsApp or submit a project inquiry brief.',
      path: '/contact',
    });
  }, []);

  return (
    <main className="bg-[#000000] text-[#DEDBC8]">
      <PrismaContact />
    </main>
  );
}
