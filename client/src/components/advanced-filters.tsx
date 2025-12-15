import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X } from "lucide-react";

export type SortOption = "rating-desc" | "rating-asc" | "price-asc" | "price-desc" | "popular" | "name";
export type PricingFilter = "all" | "free" | "monthly" | "per-request" | "one-time";

interface AdvancedFiltersProps {
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  minRating: number;
  onMinRatingChange: (rating: number) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  pricingFilter: PricingFilter;
  onPricingFilterChange: (filter: PricingFilter) => void;
  selectedFeatures: string[];
  onFeatureToggle: (feature: string) => void;
  availableFeatures: string[];
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export function AdvancedFilters({
  priceRange,
  onPriceRangeChange,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortChange,
  pricingFilter,
  onPricingFilterChange,
  selectedFeatures,
  onFeatureToggle,
  availableFeatures,
  onClearFilters,
  hasActiveFilters,
}: AdvancedFiltersProps) {
  const formatPrice = (value: number) => {
    if (value === 0) return "Free";
    if (value >= 100) return "$100+";
    return `$${value}`;
  };

  return (
    <div className="bg-muted/30 border-b">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Filters</span>
          </div>
          
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-muted-foreground"
              data-testid="button-clear-filters"
            >
              <X className="mr-1 h-3 w-3" />
              Clear all
            </Button>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Label className="text-sm">Sort By</Label>
            <Select value={sortBy} onValueChange={(v) => onSortChange(v as SortOption)}>
              <SelectTrigger data-testid="select-sort">
                <SelectValue placeholder="Sort by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="rating-desc">Highest Rated</SelectItem>
                <SelectItem value="rating-asc">Lowest Rated</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="name">Name (A-Z)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label className="text-sm">Pricing Model</Label>
            <Select value={pricingFilter} onValueChange={(v) => onPricingFilterChange(v as PricingFilter)}>
              <SelectTrigger data-testid="select-pricing">
                <SelectValue placeholder="All pricing" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pricing</SelectItem>
                <SelectItem value="free">Free Only</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="per-request">Per Request</SelectItem>
                <SelectItem value="one-time">One-Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Price Range</Label>
              <span className="text-xs text-muted-foreground">
                {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
              </span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={(v) => onPriceRangeChange(v as [number, number])}
              min={0}
              max={100}
              step={5}
              className="py-2"
              data-testid="slider-price"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm">Min Rating</Label>
              <span className="text-xs text-muted-foreground">
                {minRating}+ stars
              </span>
            </div>
            <Slider
              value={[minRating]}
              onValueChange={(v) => onMinRatingChange(v[0])}
              min={0}
              max={5}
              step={0.5}
              className="py-2"
              data-testid="slider-rating"
            />
          </div>
        </div>

        {availableFeatures.length > 0 && (
          <div className="mt-4 pt-4 border-t border-border/50">
            <Label className="text-sm mb-3 block">Filter by Features</Label>
            <div className="flex flex-wrap gap-2">
              {availableFeatures.slice(0, 12).map((feature) => {
                const isSelected = selectedFeatures.includes(feature);
                return (
                  <Badge
                    key={feature}
                    variant={isSelected ? "default" : "outline"}
                    className={`cursor-pointer toggle-elevate ${isSelected ? "toggle-elevated" : ""}`}
                    onClick={() => onFeatureToggle(feature)}
                    data-testid={`badge-feature-${feature.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {feature}
                    {isSelected && <X className="ml-1 h-3 w-3" />}
                  </Badge>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
