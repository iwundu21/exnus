'use client';

import { motion } from 'framer-motion';

type MotionDivProps = {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down';
};

export function MotionDiv({ children, className, direction = 'up' }: MotionDivProps) {
  const variants = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? 50 : -50 
    },
    visible: { 
      opacity: 1, 
      y: 0 
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
