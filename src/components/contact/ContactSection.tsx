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
    'Hello NicheSynthesis, I would like to book a free consultation.',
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

    // Open WhatsApp via a temporary anchor click (respects popup policies safely)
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
      className="relative border-t border-white/10 bg-[#08090B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left WhatsApp-first conversion copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#969CA8] uppercase">
                08 · Contact
              </p>
              <h2
                className="mt-5 font-display font-semibold tracking-[-0.035em] text-[#F5F6F8] leading-[0.98]"
                style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4.1rem)' }}
              >
                Let&apos;s discuss your <span className="text-[#2864FF]">project</span>.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#969CA8]">
                Fill in a few details about what you need and continue straight to WhatsApp with
                your enquiry ready to send — no waitlists, no automated ticket queues.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#06110A] hover:bg-[#1fc25b] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  Message Us on WhatsApp
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello NicheSynthesis, I would like to get a free consultation.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#101217] px-5 py-3 text-sm font-medium text-[#F5F6F8] hover:border-[#48DFFF]/60 transition-colors whitespace-nowrap"
                >
                  Get a Free Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 space-y-3 border-t border-white/10 pt-7">
                <p className="font-mono text-xs tracking-[0.14em] text-[#969CA8] uppercase">
                  Talk to our team
                </p>
                <div className="flex flex-col items-start gap-2.5 text-sm">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#F5F6F8] hover:text-[#48DFFF] transition-colors font-mono tabular-nums"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    {siteConfig.whatsappDisplay}
                  </a>
                  {siteConfig.businessEmail && (
                    <a
                      href={`mailto:${siteConfig.businessEmail}`}
                      className="inline-flex items-center gap-2.5 text-[#F5F6F8] hover:text-[#48DFFF] transition-colors"
                    >
                      <Mail className="h-4 w-4 text-[#48DFFF]" />
                      {siteConfig.businessEmail}
                    </a>
                  )}
                  {linkedinHref && (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-[#F5F6F8] hover:text-[#48DFFF] transition-colors"
                    >
                      <Linkedin className="h-4 w-4 text-[#48DFFF]" />
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {instagramHref && (
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-[#F5F6F8] hover:text-[#48DFFF] transition-colors"
                    >
                      <Instagram className="h-4 w-4 text-[#48DFFF]" />
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-12 border-t border-white/10 pt-6 text-xs text-[#969CA8]">
              Partnering with businesses across India and international markets.
            </p>
          </motion.div>

          {/* Right WhatsApp enquiry form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-white/10 bg-[#101217] p-6 sm:p-9"
            >
              <div className="mb-7 border-b border-white/10 pb-5">
                <h3 className="font-display text-xl font-semibold text-[#F5F6F8]">
                  Start a Project
                </h3>
                <p className="mt-1.5 text-sm text-[#969CA8]">
                  Submitting prepares a formatted enquiry and opens WhatsApp directly.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="wa-name" className="block text-xs font-medium text-[#969CA8]">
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
                    className="mt-2 w-full border border-white/12 bg-[#08090B] px-4 py-3 text-sm text-[#F5F6F8] placeholder:text-[#969CA8]/45 focus:border-[#2864FF] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="wa-email" className="block text-xs font-medium text-[#969CA8]">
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
                    className="mt-2 w-full border border-white/12 bg-[#08090B] px-4 py-3 text-sm text-[#F5F6F8] placeholder:text-[#969CA8]/45 focus:border-[#2864FF] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="wa-business" className="block text-xs font-medium text-[#969CA8]">
                    Business Name (optional)
                  </label>
                  <input
                    id="wa-business"
                    type="text"
                    maxLength={140}
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Company or brand name"
                    className="mt-2 w-full border border-white/12 bg-[#08090B] px-4 py-3 text-sm text-[#F5F6F8] placeholder:text-[#969CA8]/45 focus:border-[#2864FF] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="wa-service" className="block text-xs font-medium text-[#969CA8]">
                    Service Required *
                  </label>
                  <select
                    id="wa-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 w-full border border-white/12 bg-[#08090B] px-4 py-3 text-sm text-[#F5F6F8] focus:border-[#2864FF] focus:outline-none transition-colors"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#08090B]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="wa-description" className="block text-xs font-medium text-[#969CA8]">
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
                  className="mt-2 w-full resize-y border border-white/12 bg-[#08090B] px-4 py-3 text-sm leading-relaxed text-[#F5F6F8] placeholder:text-[#969CA8]/45 focus:border-[#2864FF] focus:outline-none transition-colors"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 border border-red-400/35 bg-red-500/10 p-4 text-sm text-red-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  <span>{error}</span>
                </div>
              )}

              {prepared && (
                <div
                  role="status"
                  className="mt-5 border border-[#25D366]/40 bg-[#0D1612] p-5 text-sm"
                >
                  <p className="font-medium text-[#F5F6F8]">
                    Your enquiry is ready for WhatsApp.
                  </p>
                  <p className="mt-1 text-xs text-[#969CA8]">
                    If WhatsApp didn&apos;t open automatically, click the button below or copy the
                    message.
                  </p>
                  <pre className="mt-4 max-h-40 overflow-auto whitespace-pre-wrap border border-white/10 bg-[#08090B] p-3 font-mono text-xs text-[#F5F6F8]/90">
                    {prepared.message}
                  </pre>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={prepared.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#06110A] hover:bg-[#1fc25b] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Open WhatsApp Enquiry
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 border border-white/15 px-3.5 py-2 text-xs font-medium text-[#F5F6F8] hover:border-white/30 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-[#48DFFF]" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied' : 'Copy Message'}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#2864FF] px-7 py-3 text-sm font-semibold tracking-[0.02em] text-white hover:bg-[#1f54df] transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue to WhatsApp
                </button>
                <span className="text-xs text-[#969CA8]">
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
