import { useEffect } from 'react';
import { ContactSection } from '../components/contact/ContactSection';

export function ContactPage() {
  useEffect(() => {
    document.title = 'Contact — NicheSynthesis®';
  }, []);

  return (
    <main className="min-h-screen bg-[#08090B] pt-20">
      <ContactSection />
    </main>
  );
}
