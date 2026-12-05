/**
 * Centralized contact and social profile configuration for Zainab Seafoods.
 */
export const SITE_CONTACT = {
  phoneDisplay: "+91 96242 81109",
  phoneHref: "tel:+919624281109",
  whatsappNumber: "919624281109",
  email: "exports@zainabseafoods.com",
  emailHref: "mailto:exports@zainabseafoods.com",
  linkedinUrl: "https://www.linkedin.com/in/rohaan-chauhan-736978230/",
  linkedinName: "Rohaan Chauhan",
} as const;

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for the export desk.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
