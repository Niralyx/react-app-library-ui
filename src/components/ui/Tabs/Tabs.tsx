import type { TabOption } from "../../../types/common.types";
import { cn } from "../../../utils/helpers";

interface TabsProps<T extends string> {
  items: TabOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
}

export function Tabs<T extends string>({
  items,
  activeId,
  onChange,
}: TabsProps<T>) {
  return (
    <div className="flex items-center gap-1" role="tablist">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[12.5px] transition-colors",
              isActive
                ? "bg-bg-subtle font-medium text-text-primary"
                : "font-normal text-text-secondary hover:bg-bg-subtle/60 hover:text-text-primary",
            )}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span
                className={cn(
                  "text-[12px] font-normal",
                  isActive ? "text-text-muted" : "text-text-placeholder",
                )}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
