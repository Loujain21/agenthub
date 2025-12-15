import { Link } from "wouter";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Star, Users, ExternalLink, GitCompare } from "lucide-react";
import type { Agent } from "@shared/schema";
import { AgentIcon } from "./agent-icon";

interface AgentCardProps {
  agent: Agent;
  isSelected?: boolean;
  onCompareToggle?: (agent: Agent) => void;
  showCompare?: boolean;
}

export function AgentCard({
  agent,
  isSelected = false,
  onCompareToggle,
  showCompare = false,
}: AgentCardProps) {
  const formatPrice = (price: number, model: string) => {
    if (price === 0) return "Free";
    if (model === "per-request") return `$${price.toFixed(4)}/request`;
    if (model === "monthly") return `$${price}/mo`;
    if (model === "one-time") return `$${price}`;
    return `$${price}`;
  };

  const formatUsageCount = (count: number) => {
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return count.toString();
  };

  return (
    <Card
      className={`group flex flex-col transition-all duration-200 hover-elevate ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      data-testid={`card-agent-${agent.id}`}
    >
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
        <AgentIcon type={agent.iconType} className="h-12 w-12 shrink-0" />
        <div className="flex-1 min-w-0">
          <h3
            className="font-semibold text-lg leading-tight truncate"
            data-testid={`text-agent-name-${agent.id}`}
          >
            {agent.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 capitalize">
            {agent.category.replace("-", " ")}
          </p>
        </div>
        {showCompare && onCompareToggle && (
          <div
            className="flex items-center gap-1.5 cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              onCompareToggle(agent);
            }}
            data-testid={`checkbox-compare-${agent.id}`}
          >
            <Checkbox checked={isSelected} />
            <GitCompare className="h-4 w-4 text-muted-foreground" />
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <p
          className="text-sm text-muted-foreground line-clamp-3 mb-4"
          data-testid={`text-agent-description-${agent.id}`}
        >
          {agent.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {agent.features.slice(0, 3).map((feature, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {feature}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-4 pt-4 border-t">
        <div className="flex items-center justify-between gap-4 w-full">
          <div>
            <p
              className="text-lg font-bold"
              data-testid={`text-agent-price-${agent.id}`}
            >
              {formatPrice(agent.price, agent.pricingModel)}
            </p>
            <p className="text-xs text-muted-foreground">
              {agent.pricingModel === "monthly" && "billed monthly"}
              {agent.pricingModel === "per-request" && "pay as you go"}
              {agent.pricingModel === "one-time" && "lifetime access"}
              {agent.price === 0 && "free tier available"}
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
              <span>{agent.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{formatUsageCount(agent.usageCount)}</span>
            </div>
          </div>
        </div>

        <Link href={`/agent/${agent.id}`} className="w-full">
          <Button
            variant="outline"
            className="w-full"
            data-testid={`button-view-agent-${agent.id}`}
          >
            View Details
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
