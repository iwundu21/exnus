'use client';

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { type ReactNode } from "react";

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
    <motion.section
      id={id}
      className={cn("py-12 sm:py-16 relative", className)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 max-w-7xl">{children}</div>
    </motion.section>
  );
}
