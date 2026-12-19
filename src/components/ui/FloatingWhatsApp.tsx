import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../lib/siteConfig';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Hello NicheSynthesis, I would like to discuss a project.',
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message NicheSynthesis on WhatsApp"
      className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#DEDBC8]/18 bg-[#101010]/95 px-4 py-2.5 text-[12px] font-medium text-[#DEDBC8] backdrop-blur-sm transition-colors hover:border-[#DEDBC8]/50 hover:bg-[#212121]"
    >
      <MessageCircle className="h-3.5 w-3.5 text-[#DEDBC8]" strokeWidth={1.8} />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
