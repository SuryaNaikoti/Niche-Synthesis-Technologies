export const SERVICE_OPTIONS = [
  'Website Development',
  'Application Development',
  'Software Development',
  'Social Media Marketing',
  'Google Ads',
  'Meta Ads',
  'SEO',
  'Business Automation',
  'AI Solutions',
  'Other',
] as const;

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  businessName: string;
  service: string;
  description: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationResult {
  if (values.fullName.trim().length < 2 || values.fullName.trim().length > 100) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) || values.email.trim().length > 180) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (values.businessName.trim().length > 140) {
    return { valid: false, error: 'Business name is too long.' };
  }
  if (!SERVICE_OPTIONS.includes(values.service as (typeof SERVICE_OPTIONS)[number])) {
    return { valid: false, error: 'Please select a service option.' };
  }
  if (values.description.trim().length < 10 || values.description.trim().length > 2000) {
    return {
      valid: false,
      error: 'Please share a brief project description (at least 10 characters).',
    };
  }
  return { valid: true };
}

export function formatWhatsAppEnquiry(values: EnquiryFormValues): string {
  const lines = [
    'Hello NicheSynthesis, I would like to discuss a project.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
  ];
  if (values.businessName.trim()) {
    lines.push(`Business: ${values.businessName.trim()}`);
  }
  lines.push(`Service: ${values.service}`);
  lines.push('');
  lines.push('Project Details:');
  lines.push(values.description.trim());
  return lines.join('\n');
}
