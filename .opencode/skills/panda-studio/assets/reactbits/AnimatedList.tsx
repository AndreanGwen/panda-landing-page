import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * AnimatedList — React Bits inspired staggered list.
 * Items rise in sequence through the shared reveal engine.
 */
export function AnimatedList({
  children,
  className,
  step = 70,
  baseDelay = 0,
}: {
  children: React.ReactNode[];
  className?: string;
  step?: number;
  baseDelay?: number;
}) {
  return (
    <ul className={cn("rb-list", className)}>
      {children.map((child, i) => (
        <li
          key={i}
          data-reveal="up"
          style={{ "--rd": `${baseDelay + i * step}ms` } as React.CSSProperties}
        >
          {child}
        </li>
      ))}
    </ul>
  );
}
