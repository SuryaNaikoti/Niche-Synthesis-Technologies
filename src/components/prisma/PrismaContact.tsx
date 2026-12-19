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

const INQUIRY_SERVICES = [
  'Website & Application Development',
  'Digital Marketing',
  'Automation & Integration',
  'AI Solutions',
  'Other',
] as const;

const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹5,00,000',
  '₹5,00,000+',
] as const;

export function PrismaContact() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<string>(INQUIRY_SERVICES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[0]);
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

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim() && !/^[+\d][\d\s\-()]{6,22}$/.test(phone.trim())) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (description.trim().length < 10) {
      setError('Please share a brief project description (at least 10 characters).');
      return;
    }

    const lines = [
      'Hello NicheSynthesis, I would like to discuss a project.',
      '',
      `Name: ${name.trim()}`,
      company.trim() ? `Business: ${company.trim()}` : null,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone / WhatsApp: ${phone.trim()}` : null,
      `Service: ${service}`,
      `Budget: ${budget}`,
      '',
      'Project Details:',
      description.trim(),
    ].filter((line): line is string => line !== null);

    const message = lines.join('\n');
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

  const inputClass =
    'mt-2 w-full rounded-[4px] border border-[#DEDBC8]/15 bg-[#000000] px-4 py-3 text-[14px] text-[#DEDBC8] placeholder:text-[#6b7280] focus:border-[#DEDBC8]/55 focus:outline-none transition-colors';

  return (
    <section
      id="contact"
      className="relative border-t border-[#DEDBC8]/10 bg-[#000000] px-6 py-24 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-[80rem]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[12px] tracking-[0.14em] text-[#6b7280] uppercase">
                Contact
              </p>
              <h2
                className="mt-4 font-normal leading-[1.04] tracking-[-0.03em] text-[#DEDBC8]"
                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
              >
                Tell us what you&apos;re{' '}
                <span className="font-serif italic">building.</span>
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-[1.65] text-[#9ca3af]">
                Complete the inquiry form to prepare a formatted brief and open WhatsApp directly.
                Submissions are sent by you through WhatsApp and are not stored in a website
                database.
              </p>

              <div className="mt-9 space-y-3 border-t border-[#DEDBC8]/12 pt-7">
                <p className="text-[12px] tracking-[0.12em] text-[#6b7280] uppercase">
                  Direct Contact
                </p>
                <div className="flex flex-col items-start gap-2.5 text-[14px]">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-[#DEDBC8] transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-[#9ca3af]" />
                    <span className="tabular-nums">{siteConfig.whatsappDisplay}</span>
                  </a>
                  {siteConfig.businessEmail && (
                    <a
                      href={`mailto:${siteConfig.businessEmail}`}
                      className="inline-flex items-center gap-2.5 text-[#DEDBC8] transition-colors hover:text-white"
                    >
                      <Mail className="h-4 w-4 text-[#9ca3af]" />
                      {siteConfig.businessEmail}
                    </a>
                  )}
                  {linkedinHref && (
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-[#DEDBC8] transition-colors hover:text-white"
                    >
                      <Linkedin className="h-4 w-4 text-[#9ca3af]" />
                      LinkedIn
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {instagramHref && (
                    <a
                      href={instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-[#DEDBC8] transition-colors hover:text-white"
                    >
                      <Instagram className="h-4 w-4 text-[#9ca3af]" />
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <p className="mt-12 border-t border-[#DEDBC8]/10 pt-6 text-[12px] text-[#6b7280]">
              Partnering with businesses across India and international markets.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[6px] border border-[#DEDBC8]/12 bg-[#101010] p-6 sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="p-name" className="block text-[12px] text-[#9ca3af]">
                    Name *
                  </label>
                  <input
                    id="p-name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="p-company" className="block text-[12px] text-[#9ca3af]">
                    Business / Company
                  </label>
                  <input
                    id="p-company"
                    type="text"
                    maxLength={140}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="p-email" className="block text-[12px] text-[#9ca3af]">
                    Email Address *
                  </label>
                  <input
                    id="p-email"
                    type="email"
                    required
                    maxLength={180}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="p-phone" className="block text-[12px] text-[#9ca3af]">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="p-phone"
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="p-service" className="block text-[12px] text-[#9ca3af]">
                    Service Required *
                  </label>
                  <select
                    id="p-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className={inputClass}
                  >
                    {INQUIRY_SERVICES.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#101010] text-[#DEDBC8]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="p-budget" className="block text-[12px] text-[#9ca3af]">
                    Project Budget
                  </label>
                  <select
                    id="p-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={inputClass}
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#101010] text-[#DEDBC8]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="p-description" className="block text-[12px] text-[#9ca3af]">
                  Project Description *
                </label>
                <textarea
                  id="p-description"
                  required
                  rows={5}
                  maxLength={2000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share your goals, timeline, or requirements..."
                  className={`${inputClass} resize-y leading-relaxed`}
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-[4px] border border-red-400/35 bg-red-500/10 p-4 text-[13px] text-red-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  <span>{error}</span>
                </div>
              )}

              {prepared && (
                <div
                  role="status"
                  className="mt-5 rounded-[4px] border border-[#DEDBC8]/25 bg-[#000000] p-5 text-[13px]"
                >
                  <p className="font-medium text-[#DEDBC8]">
                    Your inquiry is ready to send via WhatsApp.
                  </p>
                  <p className="mt-1 text-[12px] text-[#9ca3af]">
                    Nothing is stored on our server. If WhatsApp did not open automatically, use
                    the button below or copy the message.
                  </p>
                  <pre className="mt-3 max-h-40 overflow-auto whitespace-pre-wrap rounded-[4px] border border-[#DEDBC8]/10 bg-[#101010] p-3 text-[12px] text-[#DEDBC8]/90">
                    {prepared.message}
                  </pre>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={prepared.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-5 py-2 text-[12px] font-medium text-black hover:opacity-90 transition-opacity"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DEDBC8]/20 px-4 py-2 text-[12px] text-[#DEDBC8] hover:border-[#DEDBC8]/50 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied' : 'Copy Message'}
                    </button>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-7 py-3 text-[14px] font-medium text-black transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue to WhatsApp
                </button>
                <span className="text-[12px] text-[#6b7280] tabular-nums">
                  {siteConfig.whatsappDisplay}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
