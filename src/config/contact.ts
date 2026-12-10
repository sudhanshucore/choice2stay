export const PRIMARY_PHONE = "+91 81302 50578";
export const PRIMARY_PHONE_TEL = "+918130250578";
export const SECONDARY_PHONE = "+91 84480 35581";
export const SECONDARY_PHONE_TEL = "+918448035581";

export const PHONE_NUMBER = PRIMARY_PHONE_TEL;
export const DISPLAY_PHONE = PRIMARY_PHONE;
export const WHATSAPP_NUMBER = "918130250578";
export const EMAIL = "choice2stayhotels@gmail.com";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Choice2stayhotels, I would like to enquire about a stay.";

export function buildWhatsAppHref(message = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
