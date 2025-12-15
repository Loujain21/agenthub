import {
  Bot,
  BrainCircuit,
  Cpu,
  Sparkles,
  Wand2,
  Rocket,
  Lightbulb,
  Zap,
  CircuitBoard,
  Network,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AgentIconProps {
  type: string;
  className?: string;
}

const iconMap: Record<string, { icon: React.ElementType; bgClass: string }> = {
  bot: { icon: Bot, bgClass: "bg-primary/10 text-primary" },
  brain: { icon: BrainCircuit, bgClass: "bg-chart-3/10 text-chart-3" },
  cpu: { icon: Cpu, bgClass: "bg-chart-2/10 text-chart-2" },
  sparkles: { icon: Sparkles, bgClass: "bg-chart-4/10 text-chart-4" },
  wand: { icon: Wand2, bgClass: "bg-chart-5/10 text-chart-5" },
  rocket: { icon: Rocket, bgClass: "bg-primary/10 text-primary" },
  lightbulb: { icon: Lightbulb, bgClass: "bg-chart-4/10 text-chart-4" },
  zap: { icon: Zap, bgClass: "bg-chart-2/10 text-chart-2" },
  circuit: { icon: CircuitBoard, bgClass: "bg-chart-3/10 text-chart-3" },
  network: { icon: Network, bgClass: "bg-chart-5/10 text-chart-5" },
};

export function AgentIcon({ type, className }: AgentIconProps) {
  const config = iconMap[type] || iconMap.bot;
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl",
        config.bgClass,
        className
      )}
    >
      <Icon className="h-6 w-6" />
    </div>
  );
}
