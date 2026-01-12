'use client';

import { cn } from "@/lib/utils";
import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from "react";

export function Section({
  id,
  className,
  children,
}: {
  id:string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.section
      id={id}
      ref={ref}
      className={cn("py-20 sm:py-28 relative", className)}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 max-w-7xl">{children}</div>
    </motion.section>
  );
}
