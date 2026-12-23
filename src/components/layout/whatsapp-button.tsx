import { WhatsAppIcon } from "@/components/home/icons";
import { defaultSettings } from "@/lib/cms/site-content";
import { getSetting } from "@/lib/cms/settings";
import "./whatsapp-button.css";

/*
 * Floating WhatsApp chat button, shown on every page (bottom-right).
 * Number and first message come from the admin settings (whatsappNumber, whatsappMessage).
 * Built-in values: the number from NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, with country code, e.g. 919876543210).
 * With no number the button opens /contact instead.
 */
export async function WhatsAppButton() {
  const d = defaultSettings();
  const [number, message] = await Promise.all([getSetting("whatsappNumber", d.whatsappNumber), getSetting("whatsappMessage", d.whatsappMessage)]);
  const NUMBER = number.replace(/\D/g, "");
  const href = NUMBER ? `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}` : "/contact";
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
