import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import type { Category } from "@shared/schema";
import {
  Layers,
  Briefcase,
  Palette,
  BarChart3,
  Search,
  HeadphonesIcon,
  Code2,
  Megaphone,
} from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categories: { id: Category; label: string; icon: React.ElementType }[] = [
  { id: "all", label: "All Agents", icon: Layers },
  { id: "productivity", label: "Productivity", icon: Briefcase },
  { id: "creative", label: "Creative", icon: Palette },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "research", label: "Research", icon: Search },
  { id: "customer-service", label: "Customer Service", icon: HeadphonesIcon },
  { id: "development", label: "Development", icon: Code2 },
  { id: "marketing", label: "Marketing", icon: Megaphone },
];

export function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-6 py-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.id;
              return (
                <Button
                  key={category.id}
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => onCategoryChange(category.id)}
                  className="shrink-0"
                  data-testid={`button-category-${category.id}`}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {category.label}
                </Button>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
}
