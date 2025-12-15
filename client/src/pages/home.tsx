import { useState, useMemo, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CategoryFilter } from "@/components/category-filter";
import { AdvancedFilters, type SortOption, type PricingFilter } from "@/components/advanced-filters";
import { AgentGrid } from "@/components/agent-grid";
import { CompareBar } from "@/components/compare-bar";
import { Footer } from "@/components/footer";
import { AlertCircle, RefreshCw, ChevronDown, ChevronUp, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Agent, Category } from "@shared/schema";

const MAX_COMPARE = 4;

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [pricingFilter, setPricingFilter] = useState<PricingFilter>("all");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [compareAgents, setCompareAgents] = useState<Agent[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const {
    data: agents = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<Agent[]>({
    queryKey: ["/api/agents"],
  });

  const availableFeatures = useMemo(() => {
    const features = new Set<string>();
    agents.forEach((agent) => {
      agent.features.forEach((f) => features.add(f));
    });
    return Array.from(features).sort();
  }, [agents]);

  const hasActiveFilters = useMemo(() => {
    return (
      priceRange[0] > 0 ||
      priceRange[1] < 100 ||
      minRating > 0 ||
      sortBy !== "popular" ||
      pricingFilter !== "all" ||
      selectedFeatures.length > 0
    );
  }, [priceRange, minRating, sortBy, pricingFilter, selectedFeatures]);

  const clearFilters = () => {
    setPriceRange([0, 100]);
    setMinRating(0);
    setSortBy("popular");
    setPricingFilter("all");
    setSelectedFeatures([]);
  };

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((f) => f !== feature)
        : [...prev, feature]
    );
  };

  const handleCompareToggle = (agent: Agent) => {
    setCompareAgents((prev) => {
      if (prev.some((a) => a.id === agent.id)) {
        return prev.filter((a) => a.id !== agent.id);
      }
      if (prev.length >= MAX_COMPARE) {
        toast({
          title: "Maximum agents selected",
          description: `You can compare up to ${MAX_COMPARE} agents at a time.`,
          variant: "destructive",
        });
        return prev;
      }
      return [...prev, agent];
    });
  };

  const handleRemoveFromCompare = (id: string) => {
    setCompareAgents((prev) => prev.filter((a) => a.id !== id));
  };

  const handleClearCompare = () => {
    setCompareAgents([]);
  };

  const filteredAndSortedAgents = useMemo(() => {
    let result = agents.filter((agent) => {
      const matchesSearch =
        searchQuery === "" ||
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || agent.category === selectedCategory;

      const matchesPriceRange =
        agent.price >= priceRange[0] &&
        (priceRange[1] >= 100 || agent.price <= priceRange[1]);

      const matchesRating = agent.rating >= minRating;

      const matchesPricingModel =
        pricingFilter === "all" ||
        (pricingFilter === "free" && agent.price === 0) ||
        agent.pricingModel === pricingFilter;

      const matchesFeatures =
        selectedFeatures.length === 0 ||
        selectedFeatures.every((f) => agent.features.includes(f));

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPriceRange &&
        matchesRating &&
        matchesPricingModel &&
        matchesFeatures
      );
    });

    switch (sortBy) {
      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "rating-asc":
        result.sort((a, b) => a.rating - b.rating);
        break;
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result.sort((a, b) => b.usageCount - a.usageCount);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [
    agents,
    searchQuery,
    selectedCategory,
    priceRange,
    minRating,
    sortBy,
    pricingFilter,
    selectedFeatures,
  ]);

  const handleBrowseClick = () => {
    gridRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Hero onBrowseClick={handleBrowseClick} />
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="container mx-auto px-6 py-3 border-b">
        <div className="flex flex-wrap items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className="text-muted-foreground"
            data-testid="button-toggle-filters"
          >
            {showAdvancedFilters ? (
              <>
                <ChevronUp className="mr-2 h-4 w-4" />
                Hide Advanced Filters
              </>
            ) : (
              <>
                <ChevronDown className="mr-2 h-4 w-4" />
                Show Advanced Filters
                {hasActiveFilters && (
                  <span className="ml-2 bg-primary text-primary-foreground rounded-full h-5 w-5 text-xs flex items-center justify-center">
                    !
                  </span>
                )}
              </>
            )}
          </Button>

          <Button
            variant={showCompare ? "default" : "outline"}
            size="sm"
            onClick={() => setShowCompare(!showCompare)}
            data-testid="button-toggle-compare"
          >
            <GitCompare className="mr-2 h-4 w-4" />
            {showCompare ? "Hide Compare" : "Compare Agents"}
            {compareAgents.length > 0 && (
              <span className="ml-2 bg-primary-foreground text-primary rounded-full h-5 w-5 text-xs flex items-center justify-center">
                {compareAgents.length}
              </span>
            )}
          </Button>
        </div>
      </div>

      {showAdvancedFilters && (
        <AdvancedFilters
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          minRating={minRating}
          onMinRatingChange={setMinRating}
          sortBy={sortBy}
          onSortChange={setSortBy}
          pricingFilter={pricingFilter}
          onPricingFilterChange={setPricingFilter}
          selectedFeatures={selectedFeatures}
          onFeatureToggle={handleFeatureToggle}
          availableFeatures={availableFeatures}
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />
      )}

      <main className="flex-1 bg-background">
        <div
          ref={gridRef}
          className={`container mx-auto px-6 py-12 ${compareAgents.length > 0 ? "pb-32" : ""}`}
          data-testid="section-agents"
        >
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2" data-testid="text-section-title">
              {selectedCategory === "all"
                ? "All AI Agents"
                : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1).replace("-", " ")} Agents`}
            </h2>
            <p className="text-muted-foreground" data-testid="text-agent-count">
              {filteredAndSortedAgents.length} agent{filteredAndSortedAgents.length !== 1 ? "s" : ""}{" "}
              available
            </p>
          </div>

          {isError ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-testid="error-state"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mb-4">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Failed to load agents
              </h3>
              <p className="text-muted-foreground max-w-md mb-6">
                We couldn't load the AI agents at this time. Please check your
                connection and try again.
              </p>
              <Button onClick={() => refetch()} data-testid="button-retry">
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
            </div>
          ) : (
            <AgentGrid
              agents={filteredAndSortedAgents}
              isLoading={isLoading}
              compareAgents={compareAgents}
              onCompareToggle={handleCompareToggle}
              showCompare={showCompare}
            />
          )}
        </div>
      </main>

      <CompareBar
        agents={compareAgents}
        onRemove={handleRemoveFromCompare}
        onClear={handleClearCompare}
      />

      <Footer />
    </div>
  );
}
