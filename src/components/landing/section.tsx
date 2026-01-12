import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Section({
  id,
  className,
  children,
}: {
  id:string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-28 relative", className)}>
      <div className="container mx-auto px-4 max-w-7xl">{children}</div>
    </section>
  );
}
