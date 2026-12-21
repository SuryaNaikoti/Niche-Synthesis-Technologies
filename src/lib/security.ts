export function getSafeExternalUrl(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getSafeImageUrl(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  // Reject javascript:, data:, vbscript:, blob:, and protocol-relative URLs for stored editorial images
  if (/^(javascript|data|vbscript|blob):/i.test(trimmed) || trimmed.startsWith('//')) {
    return null;
  }
  // Allow root-relative local assets (e.g. /images/...)
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
    // Permit http: only for local emulator/dev origins
    if (
      parsed.protocol === 'http:' &&
      (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost')
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getSafeCanonicalUrl(
  raw: string | null | undefined,
  fallbackUrl: string,
): string {
  const safe = getSafeImageUrl(raw);
  if (safe && safe.startsWith('https://')) {
    return safe;
  }
  return fallbackUrl;
}

export function getSafeDisplayHost(raw: string | null | undefined): string {
  const safe = getSafeExternalUrl(raw);
  if (!safe) return '';
  try {
    return new URL(safe).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

export function getSafeEmailAddress(raw: string | null | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (trimmed.length === 0 || trimmed.length > 180) return null;
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(trimmed) ? trimmed : null;
}
