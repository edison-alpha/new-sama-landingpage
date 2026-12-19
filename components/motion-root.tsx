"use client";

import { MotionConfig } from "motion/react";

/** Motion follows the visitor's reduced-motion setting everywhere on the page. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
