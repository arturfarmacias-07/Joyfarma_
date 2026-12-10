export const OFFICIAL_PHONE_LOCAL = '939220382';
export const OFFICIAL_COUNTRY_CODE = '244';
export const OFFICIAL_PHONE_E164 = `+${OFFICIAL_COUNTRY_CODE}${OFFICIAL_PHONE_LOCAL}`;
export const OFFICIAL_WHATSAPP_DIGITS = `${OFFICIAL_COUNTRY_CODE}${OFFICIAL_PHONE_LOCAL}`;
export const OFFICIAL_PHONE_DISPLAY = '+244 939 220 382';
export const OFFICIAL_EMAIL = 'joyfarma01@gmail.com';
export const OFFICIAL_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Rotunda+do+Camama,+Luanda,+Angola';

export function getPhoneCallHref(): string {
  return `tel:${OFFICIAL_PHONE_E164}`;
}

export function getWhatsAppHref(message?: string): string {
  const base = `https://wa.me/${OFFICIAL_WHATSAPP_DIGITS}`;
  if (!message) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message)}`;
}
