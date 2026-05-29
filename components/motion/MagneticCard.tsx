"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cardMotion } from "./variants";

interface MagneticCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  disableTilt?: boolean;
}

export function MagneticCard({ children, className, delay = 0, disableTilt = false }: MagneticCardProps) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [4, -4]), { stiffness: 160, damping: 22 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-4, 4]), { stiffness: 160, damping: 22 });

  return (
    <motion.div
      className={className}
      variants={cardMotion}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ delay }}
      style={disableTilt ? {} : { rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        if (disableTilt) return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width);
        y.set((e.clientY - rect.top) / rect.height);
      }}
      onMouseLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      whileHover={disableTilt ? {} : { y: -6, scale: 1.012, transition: { type: "spring", stiffness: 220, damping: 24 } }}
    >
      {children}
    </motion.div>
  );
}
