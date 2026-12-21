import { WhatsAppIcon } from "@/components/home/icons";
import "./whatsapp-button.css";

/*
 * Floating WhatsApp chat button, shown on every page (bottom-right).
 * Set the business number (digits only, with country code, e.g. 919876543210) in
 * NEXT_PUBLIC_WHATSAPP_NUMBER. Until it is set the button opens /contact instead.
 */
const NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const MESSAGE = "Hi AI GreenTick, I would like to know more about your WhatsApp Business API platform.";

export function WhatsAppButton() {
  const href = NUMBER ? `https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}` : "/contact";
  return (
    <a
      href={href}
      {...(NUMBER ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="gt-wa-btn"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="gt-wa-btn__pulse" aria-hidden="true" />
      <WhatsAppIcon className="gt-wa-btn__icon" />
    </a>
  );
}
