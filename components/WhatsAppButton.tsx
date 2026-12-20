import { whatsAppHref } from "@/config/company";
import { IconWhatsApp } from "./icons";

/** Primary CTA. `message` carries the page context into the chat; data-* feeds analytics. */
export function WhatsAppButton({ message, label, variant = "solid", className = "" }: { message: string; label: string; variant?: "solid" | "light"; className?: string }) {
  const style = variant === "solid" ? "btn-whatsapp" : "btn bg-white text-forest-800 hover:bg-shoot-100";
  return (
    <a href={whatsAppHref(message)} target="_blank" rel="noopener noreferrer" data-event="whatsapp_click" className={`${style} ${className}`}>
      <IconWhatsApp className="h-5 w-5" />
      <span>{label}</span>
    </a>
  );
}
