import { whatsAppHref } from "@/config/company";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Primary CTA. `message` carries the page context into the chat; data-* feeds analytics. */
export function WhatsAppButton({ message, label, variant = "solid", className = "" }: { message: string; label: string; variant?: "solid" | "light"; className?: string }) {
  const styles =
    variant === "solid"
      ? "bg-[#1f9d55] text-white hover:bg-[#178246]"
      : "bg-white text-leaf-800 hover:bg-leaf-50";
  return (
    <a
      href={whatsAppHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-event="whatsapp_click"
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold shadow-sm transition-colors ${styles} ${className}`}
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}
