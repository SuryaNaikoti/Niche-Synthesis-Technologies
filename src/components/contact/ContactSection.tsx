import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../../lib/siteConfig';
import { getSafeExternalUrl } from '../../lib/security';
import {
  formatWhatsAppEnquiry,
  SERVICE_OPTIONS,
  validateEnquiryForm,
} from '../../lib/validation';

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<{ url: string; message: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello NicheSynthesis, I would like to discuss a project.',
  );
  const linkedinHref = getSafeExternalUrl(siteConfig.linkedinUrl);
  const instagramHref = getSafeExternalUrl(siteConfig.instagramUrl);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setCopied(false);

    const values = { fullName, email, businessName, service, description };
    const result = validateEnquiryForm(values);
    if (!result.valid) {
      setError(result.error || 'Please check the required fields.');
      return;
    }

    const message = formatWhatsAppEnquiry(values);
    const url = buildWhatsAppUrl(message);
    setPrepared({ url, message });

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F3F2EE] py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#565E6B] uppercase">
                08 · Contact
              </p>
              <h2
                className="mt-4 font-display font-semibold tracking-[-0.035em] text-[#20252D] leading-[1.02]"
                style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.8rem)' }}
              >
                Let&apos;s discuss your <span className="text-[#3563E9]">project</span>.
              </h2>
              <p className="mt-5 max-w-md text-base leading-[1.7] text-[#565E6B]">
                Share your project details below to open a formatted enquiry directly in WhatsApp.
              </p>

              <div className="mt-8">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[4px] bg-[#20252D] px-5 py-3 text-sm font-semibold text-[#F3F2EE] hover:bg-[#3563E9] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Message Us on WhatsApp
                </a>
              </div>

              <div className="mt-10 space-y-3 border-t border-[#DDDAD0] pt-7">
                <p className="font-mono text-xs tracking-[0.14em] text-[#565E6B] uppercase">
                  Direct Contact
                </p>
                <div className="flex flex-col items-start gap-2.5 text-sm">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 font-mono text-[#20252D] hover:text-[#3563E9] transition-colors tabular-nums"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    {siteConfig.whatsappDisplay}
                  </a>
                  {siteConfig.businessEmail && (
                    <a
                      href={`mailto:${siteConfig.businessEmail}`}
                      className="inline-flex items-center gap-2.5 text-[#20252D] hover:text-[#3563E9] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#3563E9]" />
                      {siteConfig.businessEmail}
                    </a>
                  )}
                  {linkedinHref && (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-[#20252D] hover:text-[#3563E9] transition-colors"
                    >
                      <Linkedin className="h-4 w-4 text-[#3563E9]" />
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {instagramHref && (
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-[#20252D] hover:text-[#3563E9] transition-colors"
                    >
                      <Instagram className="h-4 w-4 text-[#3563E9]" />
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-10 border-t border-[#DDDAD0] pt-6 text-xs text-[#565E6B]">
              Partnering with businesses across India and international markets.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[6px] border border-[#DDDAD0] bg-white p-6 shadow-sm shadow-[#20252D]/[0.04] sm:p-9"
            >
              <div className="mb-7 border-b border-[#E6E3DA] pb-5">
                <h3 className="font-display text-xl font-semibold text-[#20252D]">
                  Start a Project
                </h3>
                <p className="mt-1.5 text-sm text-[#565E6B]">
                  Submitting prepares a formatted enquiry and opens WhatsApp directly.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="wa-name" className="block text-xs font-semibold text-[#20252D]">
                    Full Name *
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    required
                    maxLength={100}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-[4px] border border-[#D4D0C5] bg-[#F9F8F5] px-4 py-3 text-sm text-[#20252D] placeholder:text-[#868D98] focus:border-[#3563E9] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="wa-email" className="block text-xs font-semibold text-[#20252D]">
                    Email Address *
                  </label>
                  <input
                    id="wa-email"
                    type="email"
                    required
                    maxLength={180}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-[4px] border border-[#D4D0C5] bg-[#F9F8F5] px-4 py-3 text-sm text-[#20252D] placeholder:text-[#868D98] focus:border-[#3563E9] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="wa-business" className="block text-xs font-semibold text-[#20252D]">
                    Business Name (optional)
                  </label>
                  <input
                    id="wa-business"
                    type="text"
                    maxLength={140}
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Company or brand name"
                    className="mt-2 w-full rounded-[4px] border border-[#D4D0C5] bg-[#F9F8F5] px-4 py-3 text-sm text-[#20252D] placeholder:text-[#868D98] focus:border-[#3563E9] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="wa-service" className="block text-xs font-semibold text-[#20252D]">
                    Service Required *
                  </label>
                  <select
                    id="wa-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 w-full rounded-[4px] border border-[#D4D0C5] bg-[#F9F8F5] px-4 py-3 text-sm text-[#20252D] focus:border-[#3563E9] focus:bg-white focus:outline-none transition-colors"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-white text-[#20252D]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="wa-description" className="block text-xs font-semibold text-[#20252D]">
                  Project Description *
                </label>
                <textarea
                  id="wa-description"
                  required
                  rows={5}
                  maxLength={2000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell us about your website, campaign, or business goals..."
                  className="mt-2 w-full resize-y rounded-[4px] border border-[#D4D0C5] bg-[#F9F8F5] px-4 py-3 text-sm leading-relaxed text-[#20252D] placeholder:text-[#868D98] focus:border-[#3563E9] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-[4px] border border-red-300 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{error}</span>
                </div>
              )}

              {prepared && (
                <div
                  role="status"
                  className="mt-5 rounded-[4px] border border-[#3563E9]/30 bg-[#F3F2EE] p-5 text-sm"
                >
                  <p className="font-semibold text-[#20252D]">
                    Your enquiry is ready for WhatsApp.
                  </p>
                  <p className="mt-1 text-xs text-[#565E6B]">
                    If WhatsApp didn&apos;t open automatically, click the button below or copy the
                    message.
                  </p>
                  <pre className="mt-4 max-h-40 overflow-auto whitespace-pre-wrap rounded-[4px] border border-[#DDDAD0] bg-white p-3 font-mono text-xs text-[#20252D]">
                    {prepared.message}
                  </pre>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={prepared.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-[4px] bg-[#20252D] px-4 py-2 text-xs font-semibold text-[#F3F2EE] hover:bg-[#3563E9] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                      Open WhatsApp Enquiry
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D4D0C5] bg-white px-3.5 py-2 text-xs font-medium text-[#20252D] hover:border-[#3563E9] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[#3563E9]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? 'Copied' : 'Copy Message'}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#3563E9] px-7 py-3.5 text-sm font-semibold tracking-[0.01em] text-white hover:bg-[#2952C9] transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue to WhatsApp
                </button>
                <span className="text-xs text-[#565E6B]">
                  Direct to {siteConfig.whatsappDisplay}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
