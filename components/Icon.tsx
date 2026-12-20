import { Droplets, Flower2, Shovel, Sprout, Trees, TreePalm } from "lucide-react";
import type { Service } from "@/content/services";

const ICONS = { sprout: Sprout, trees: Trees, palm: TreePalm, shovel: Shovel, flower: Flower2, droplets: Droplets };

export function ServiceIcon({ name, className = "h-6 w-6" }: { name: Service["icon"]; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden />;
}
