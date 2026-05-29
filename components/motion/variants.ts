import type { Variants } from "framer-motion";

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 18, filter: "blur(10px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -18, filter: "blur(10px)", transition: { duration: 0.28 } },
};

export const cardMotion: Variants = {
  initial: { opacity: 0, y: 24, scale: 0.98, filter: "blur(8px)" },
  animate: {
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0, y: -12, scale: 0.96, filter: "blur(10px)",
    transition: { duration: 0.28 },
  },
};

export const listStagger: Variants = {
  animate: { transition: { staggerChildren: 0.06 } },
};

export const signalArrival: Variants = {
  initial: { opacity: 0, y: 32, scale: 0.94, filter: "blur(12px)" },
  animate: {
    opacity: 1, y: 0, scale: 1, filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  },
};

export const readExit: Variants = {
  exit: {
    opacity: 0, scale: 0.96, y: -8, filter: "blur(8px)",
    transition: { duration: 0.28 },
  },
};
