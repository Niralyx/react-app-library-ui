import type { AppCategory } from "../../../types/appLibrary.types";
import { cn } from "../../../utils/helpers";

interface CategoryPillsProps {
  categories: ("All" | AppCategory)[];
  selectedCategory: "All" | AppCategory;
  onSelect: (category: "All" | AppCategory) => void;
}

export function CategoryPills({
  categories,
  selectedCategory,
  onSelect,
}: CategoryPillsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="App categories">
      {categories.map((category) => {
        const isActive = category === selectedCategory;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full px-3 py-1 text-[12.5px] transition-colors",
              isActive
                ? "border border-transparent bg-bg-active font-medium text-text-primary"
                : "border border-border-default bg-white font-[450] text-text-secondary hover:bg-bg-subtle hover:text-text-primary",
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
