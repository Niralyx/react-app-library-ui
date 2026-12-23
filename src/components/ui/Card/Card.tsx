import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../../utils/helpers";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export function Card({
  children,
  interactive = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-border-default bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
        interactive && "cursor-pointer transition-colors hover:border-border-strong",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
