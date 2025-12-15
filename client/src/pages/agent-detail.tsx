import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AgentIcon } from "@/components/agent-icon";
import { ReviewSection } from "@/components/review-section";
import { ContactAgentDialog } from "@/components/contact-agent-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Star,
  Users,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  Zap,
} from "lucide-react";
import type { Agent } from "@shared/schema";

function AgentDetailSkeleton() {
  return (
    <div className="container mx-auto px-6 py-12">
      <Skeleton className="h-9 w-32 mb-8" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-start gap-6">
            <Skeleton className="h-20 w-20 rounded-xl shrink-0" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-32" />
              <div className="flex gap-2">
                <Skeleton className="h-5 w-12" />
                <Skeleton className="h-5 w-16" />
              </div>
            </div>
          </div>
          <Skeleton className="h-24 w-full" />
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-full" />
            ))}
          </div>
        </div>
        <div>
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function AgentDetail() {
  const { id } = useParams<{ id: string }>();
  const [showContactDialog, setShowContactDialog] = useState(false);

  const {
    data: agent,
    isLoading,
    isError,
    refetch,
  } = useQuery<Agent>({
    queryKey: ["/api/agents", id],
    enabled: !!id,
  });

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

  const getPricingDescription = (model: string) => {
    switch (model) {
      case "monthly":
        return "Billed monthly. Cancel anytime.";
      case "per-request":
        return "Pay only for what you use.";
      case "one-time":
        return "One-time purchase. Lifetime access.";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header searchQuery="" onSearchChange={() => {}} />

      <main className="flex-1 bg-background">
        {isLoading ? (
          <AgentDetailSkeleton />
        ) : isError || !agent ? (
          <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mb-4">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Agent not found</h3>
              <p className="text-muted-foreground max-w-md mb-6">
                We couldn't find this agent. It may have been removed or the link
                may be incorrect.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/">
                  <Button variant="outline" data-testid="button-back-home">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Home
                  </Button>
                </Link>
                <Button onClick={() => refetch()} data-testid="button-retry">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Try Again
                </Button>
              </div>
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

            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-8">
                <div className="flex items-start gap-6">
                  <AgentIcon
                    type={agent.iconType}
                    className="h-20 w-20 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h1
                      className="text-3xl font-bold mb-2"
                      data-testid="text-agent-detail-name"
                    >
                      {agent.name}
                    </h1>
                    <p className="text-muted-foreground mb-3 capitalize">
                      {agent.category.replace("-", " ")}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
                        <span className="font-medium">
                          {agent.rating.toFixed(1)}
                        </span>
                        <span className="text-muted-foreground">rating</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">
                          {formatUsageCount(agent.usageCount)}
                        </span>
                        <span className="text-muted-foreground">users</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold mb-4">About</h2>
                  <p
                    className="text-muted-foreground leading-relaxed"
                    data-testid="text-agent-detail-description"
                  >
                    {agent.description}
                  </p>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">Features</h2>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {agent.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                      >
                        <CheckCircle2 className="h-5 w-5 text-chart-2 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h2 className="text-xl font-semibold mb-4">
                    Technical Details
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground mb-1">
                        Category
                      </p>
                      <p className="font-medium capitalize">
                        {agent.category.replace("-", " ")}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground mb-1">
                        Pricing Model
                      </p>
                      <p className="font-medium capitalize">
                        {agent.pricingModel.replace("-", " ")}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground mb-1">
                        Total Users
                      </p>
                      <p className="font-medium">
                        {agent.usageCount.toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/50">
                      <p className="text-sm text-muted-foreground mb-1">
                        Average Rating
                      </p>
                      <p className="font-medium">{agent.rating.toFixed(1)} / 5.0</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <ReviewSection agentId={agent.id} />
              </div>

              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between gap-4">
                      <span>Pricing</span>
                      {agent.price === 0 && (
                        <Badge variant="secondary">Free</Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <p
                        className="text-4xl font-bold mb-2"
                        data-testid="text-agent-detail-price"
                      >
                        {formatPrice(agent.price, agent.pricingModel)}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {getPricingDescription(agent.pricingModel)}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <Button
                        className="w-full"
                        size="lg"
                        onClick={() => setShowContactDialog(true)}
                        data-testid="button-contact-agent"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Contact Agent
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full"
                        size="lg"
                        data-testid="button-get-started"
                      >
                        <Zap className="mr-2 h-4 w-4" />
                        {agent.price === 0 ? "Get Started Free" : "Learn More"}
                      </Button>
                    </div>

                    <Separator />

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-chart-2" />
                        <span>Instant access after purchase</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-chart-2" />
                        <span>24/7 support included</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-chart-2" />
                        <span>30-day money back guarantee</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />

      {agent && (
        <ContactAgentDialog
          agent={agent}
          isOpen={showContactDialog}
          onClose={() => setShowContactDialog(false)}
        />
      )}
    </div>
  );
}
