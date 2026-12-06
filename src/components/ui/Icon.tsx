import {
  Laptop, Cpu, Server, HardDrive, Network, Keyboard, ShieldCheck, Cloud, Code2, Headset,
  Layers, Truck, Boxes, Database, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types";

const icons: Record<IconName, React.ComponentType<LucideProps>> = {
  laptop: Laptop, cpu: Cpu, server: Server, "hard-drive": HardDrive, network: Network,
  keyboard: Keyboard, shield: ShieldCheck, cloud: Cloud, code: Code2, headset: Headset,
  layers: Layers, truck: Truck, boxes: Boxes, database: Database,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = icons[name];
  return <C aria-hidden="true" {...props} />;
}
