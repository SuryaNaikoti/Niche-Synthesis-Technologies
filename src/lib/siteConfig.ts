function cleanEnv(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Centralized NicheSynthesis® site and WhatsApp contact configuration.
 * Update the WhatsApp number here once to update every CTA across the site.
 */
export const siteConfig = {
  brand: 'NicheSynthesis®',
  brandUpper: 'NICHE SYNTHESIS',
  tagline: 'We build digital. We grow businesses.',
  supportingPositioning:
    'Building digital experiences, software solutions and growth-focused strategies for modern businesses.',
  whatsappDisplay: '+91 99083 90114',
  whatsappNumber: '919908390114',
  businessEmail: cleanEnv(import.meta.env.VITE_BUSINESS_EMAIL),
  linkedinUrl: cleanEnv(import.meta.env.VITE_LINKEDIN_URL),
  instagramUrl: cleanEnv(import.meta.env.VITE_INSTAGRAM_URL),
};

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message || !message.trim()) return base;
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}
