export function buildTelHref(phone: string): string | null {
  const cleaned = phone.trim().replace(/[^\d+]/g, "");
  if (!cleaned) {
    return null;
  }

  // Convert local Bangladesh mobile numbers (01XXXXXXXXX) to international E.164.
  if (/^01\d{9}$/.test(cleaned)) {
    return `tel:+88${cleaned}`;
  }

  return `tel:${cleaned}`;
}

export function buildWhatsappHref(
  number: string,
  message?: string,
): string | null {
  const cleaned = number.trim().replace(/[^\d+]/g, "");
  if (!cleaned) {
    return null;
  }

  const normalized = /^01\d{9}$/.test(cleaned)
    ? `88${cleaned}`
    : cleaned.replace(/^\+/, "");

  if (!normalized) {
    return null;
  }

  const query = message?.trim()
    ? `?text=${encodeURIComponent(message.trim())}`
    : "";

  return `https://wa.me/${normalized}${query}`;
}

export function normalizeHttpsUrl(url: string): string | null {
  const trimmed = url.trim();
  return /^https:\/\/[^\s]+$/i.test(trimmed) ? trimmed : null;
}
