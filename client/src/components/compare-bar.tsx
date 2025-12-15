import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AgentIcon } from "@/components/agent-icon";
import { X, GitCompare } from "lucide-react";
import type { Agent } from "@shared/schema";

interface CompareBarProps {
  agents: Agent[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function CompareBar({ agents, onRemove, onClear }: CompareBarProps) {
  if (agents.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <GitCompare className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Compare</span>
              <Badge variant="secondary">{agents.length}</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center gap-2 bg-muted rounded-full pl-2 pr-1 py-1"
                  data-testid={`compare-item-${agent.id}`}
                >
                  <AgentIcon type={agent.iconType} className="h-5 w-5" />
                  <span className="text-sm font-medium max-w-24 truncate">
                    {agent.name}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 rounded-full"
                    onClick={() => onRemove(agent.id)}
                    data-testid={`button-remove-compare-${agent.id}`}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={onClear} data-testid="button-clear-compare">
              Clear All
            </Button>
            <Link href={`/compare?ids=${agents.map((a) => a.id).join(",")}`}>
              <Button disabled={agents.length < 2} data-testid="button-compare-now">
                Compare Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
