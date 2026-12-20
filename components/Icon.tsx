import type { Service } from "@/content/services";
import { SERVICE_ICONS } from "./icons";

export function ServiceIcon({ name, className = "h-6 w-6" }: { name: Service["icon"]; className?: string }) {
  const Icon = SERVICE_ICONS[name];
  return <Icon className={className} />;
}
