import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Users } from "lucide-react";

interface HeroProps {
  onBrowseClick: () => void;
}

export function Hero({ onBrowseClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-chart-3/10 via-transparent to-transparent opacity-50" />
      
      <div className="container relative mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Discover the future of AI automation</span>
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Find the Perfect{" "}
            <span className="bg-gradient-to-r from-primary to-chart-3 bg-clip-text text-transparent">
              AI Agent
            </span>{" "}
            for Your Needs
          </h1>
          
          <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
            Browse our curated marketplace of AI agents designed to supercharge your
            productivity, creativity, and business operations.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" onClick={onBrowseClick} data-testid="button-browse-agents">
              Browse Agents
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <span>1,200+ AI Agents</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chart-2/10">
                <Users className="h-4 w-4 text-chart-2" />
              </div>
              <span>50,000+ Users</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-chart-3/10">
                <Shield className="h-4 w-4 text-chart-3" />
              </div>
              <span>Enterprise Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
