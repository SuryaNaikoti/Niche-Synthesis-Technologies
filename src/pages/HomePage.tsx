import { useEffect } from 'react';
import { PrismaHero } from '../components/prisma/PrismaHero';
import { PrismaAbout } from '../components/prisma/PrismaAbout';
import { PrismaFeatures } from '../components/prisma/PrismaFeatures';
import { PrismaSelectedWork } from '../components/prisma/PrismaSelectedWork';
import { PrismaHowWeWork } from '../components/prisma/PrismaHowWeWork';
import { PrismaWhyUs } from '../components/prisma/PrismaWhyUs';
import { PrismaExpertise } from '../components/prisma/PrismaExpertise';
import { PrismaFinalCTA } from '../components/prisma/PrismaFinalCTA';
import { PrismaContact } from '../components/prisma/PrismaContact';
import { PrismaFooter } from '../components/prisma/PrismaFooter';

export function HomePage() {
  useEffect(() => {
    document.title = 'NicheSynthesis — Digital Solutions Agency | Web, Apps, Marketing & Automation';
  }, []);

  return (
    <main className="bg-[#000000] text-[#DEDBC8]">
      <PrismaHero />
      <PrismaAbout />
      <PrismaFeatures />
      <PrismaSelectedWork />
      <PrismaHowWeWork />
      <PrismaWhyUs />
      <PrismaExpertise />
      <PrismaFinalCTA />
      <PrismaContact />
      <PrismaFooter />
    </main>
  );
}
