'use client';

import { cn } from "@/lib/utils";
import { motion } from 'framer-motion';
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
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      id={id}
      className={cn("py-20 sm:py-28 relative", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 max-w-7xl">{children}</div>
    </motion.section>
  );
}
