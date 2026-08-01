import { socialConfig } from "@/config/social";

export function createWhatsappUrl(
  message: string = socialConfig.whatsapp.defaultMessage
) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${socialConfig.whatsapp.number}?text=${encodedMessage}`;
}
