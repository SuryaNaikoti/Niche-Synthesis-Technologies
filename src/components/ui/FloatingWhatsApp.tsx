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
      className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2.5 border border-white/15 bg-[#101217]/95 px-4 py-3 text-xs font-semibold tracking-wide text-[#F5F6F8] shadow-lg shadow-black/40 transition-colors hover:border-[#25D366] hover:bg-[#141A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#48DFFF]"
    >
      <MessageCircle className="h-4 w-4 text-[#25D366]" strokeWidth={2} />
      <span className="hidden sm:inline whitespace-nowrap">Message Us on WhatsApp</span>
    </a>
  );
}
