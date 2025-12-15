import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearch, Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AgentIcon } from "@/components/agent-icon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Star,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Zap,
} from "lucide-react";
import type { Agent } from "@shared/schema";

function ComparisonSkeleton() {
  return (
    <div className="container mx-auto px-6 py-12">
      <Skeleton className="h-9 w-32 mb-8" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-96 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function Compare() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const ids = params.get("ids")?.split(",").filter(Boolean) || [];

  const {
    data: agents = [],
    isLoading,
    isError,
  } = useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });

  const selectedAgents = useMemo(() => {
    return agents.filter((agent) => ids.includes(agent.id));
  }, [agents, ids]);

  const allFeatures = useMemo(() => {
    const features = new Set<string>();
    selectedAgents.forEach((agent) => {
      agent.features.forEach((f) => features.add(f));
    });
    return Array.from(features).sort();
  }, [selectedAgents]);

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
    <div className="min-h-screen flex flex-col">
      <Header searchQuery="" onSearchChange={() => {}} />

      <main className="flex-1 bg-background">
        {isLoading ? (
          <ComparisonSkeleton />
        ) : isError || selectedAgents.length === 0 ? (
          <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mb-4">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No agents to compare</h3>
              <p className="text-muted-foreground max-w-md mb-6">
                Select at least 2 agents from the marketplace to compare them.
              </p>
              <Link href="/">
                <Button data-testid="button-back-to-browse">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Browse Agents
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="container mx-auto px-6 py-12">
            <Link href="/">
              <Button variant="ghost" className="mb-8" data-testid="button-back">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Agents
              </Button>
            </Link>

            <h1 className="text-3xl font-bold mb-2">Compare Agents</h1>
            <p className="text-muted-foreground mb-8">
              Comparing {selectedAgents.length} agents side by side
            </p>

            <div
              className="grid gap-6"
              style={{
                gridTemplateColumns: `repeat(${Math.min(selectedAgents.length, 4)}, minmax(0, 1fr))`,
              }}
            >
              {selectedAgents.map((agent) => (
                <Card key={agent.id} data-testid={`compare-card-${agent.id}`}>
                  <CardHeader className="text-center">
                    <AgentIcon
                      type={agent.iconType}
                      className="h-16 w-16 mx-auto mb-4"
                    />
                    <CardTitle className="text-lg">{agent.name}</CardTitle>
                    <Badge variant="outline" className="mx-auto capitalize">
                      {agent.category.replace("-", " ")}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold">
                        {formatPrice(agent.price, agent.pricingModel)}
                      </p>
                      <p className="text-sm text-muted-foreground capitalize">
                        {agent.pricingModel.replace("-", " ")}
                      </p>
                    </div>

                    <div className="flex justify-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
                        <span className="font-medium">
                          {agent.rating.toFixed(1)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{formatUsageCount(agent.usageCount)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-medium">Features</p>
                      <div className="space-y-1">
                        {allFeatures.map((feature) => {
                          const hasFeature = agent.features.includes(feature);
                          return (
                            <div
                              key={feature}
                              className="flex items-center gap-2 text-sm"
                            >
                              {hasFeature ? (
                                <CheckCircle2 className="h-4 w-4 text-chart-2 shrink-0" />
                              ) : (
                                <XCircle className="h-4 w-4 text-muted-foreground/30 shrink-0" />
                              )}
                              <span
                                className={
                                  hasFeature ? "" : "text-muted-foreground/50"
                                }
                              >
                                {feature}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <Link href={`/agent/${agent.id}`}>
                      <Button className="w-full" data-testid={`button-view-${agent.id}`}>
                        <Zap className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
