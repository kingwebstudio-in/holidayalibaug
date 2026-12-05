const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function formatReadableDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso));
  if (!m) return String(iso);
  const year = Number(m[1]);
  const month = MONTHS[Number(m[2]) - 1] ?? m[2];
  const day = Number(m[3]);
  return `${day} ${month} ${year}`;
}

export interface OwnerEnquiryMessageInput {
  villaName: string;
  villaLocation?: string | null;
  customerName: string;
  customerPhone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message?: string | null;
}

export function buildOwnerEnquiryMessage(input: OwnerEnquiryMessageInput): string {
  const lines = [
    'Hello! You have received a new villa enquiry through HolidayAlibaug.com.',
    '',
    `Villa: ${input.villaName}`,
  ];
  if (input.villaLocation && input.villaLocation.trim()) {
    lines.push(`Location: ${input.villaLocation.trim()}`);
  }
  lines.push(
    '',
    `Customer Name: ${input.customerName.trim()}`,
    `Customer Phone: ${input.customerPhone.trim()}`,
    `Check-in: ${formatReadableDate(input.checkIn)}`,
    `Check-out: ${formatReadableDate(input.checkOut)}`,
    `Guests: ${input.guests}`,
  );
  if (input.message && input.message.trim()) {
    lines.push('', `Message: ${input.message.trim()}`);
  }
  lines.push(
    '',
    'Please contact the customer directly for further discussion.',
    '',
    'Website: https://www.holidayalibaug.com/',
  );
  return lines.join('\n');
}

export function buildWhatsAppClickToChatUrl(
  number: string | null | undefined,
  text: string,
): string | null {
  const digits = (number ?? '').replace(/[^0-9]/g, '');
  if (!/^[1-9][0-9]{7,14}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Extension point for future official WhatsApp Business Cloud API integration.
 * Uses environment variables (`WHATSAPP_CLOUD_API_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`) when configured.
 */
export function isWhatsAppCloudApiConfigured(): boolean {
  return Boolean(process.env.WHATSAPP_CLOUD_API_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}
