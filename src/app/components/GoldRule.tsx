import { motion } from "motion/react";

/**
 * The house's signature gesture: a short gold rule that draws itself in.
 * Reused across section intros so the whole site shares one motion language.
 *
 * - `immediate` plays on mount (for the hero); otherwise it draws in on scroll.
 * - `center` centres it within its container.
 */
export function GoldRule({
  className = "",
  center = false,
  immediate = false,
  delay = 0,
}: {
  className?: string;
  center?: boolean;
  immediate?: boolean;
  delay?: number;
}) {
  // Always draw in on mount. (Previously scroll-gated via whileInView, which
  // could leave the rule — and the content it anchors — invisible on some
  // loads/browsers and in full-page screenshots. `immediate` is kept for API
  // compatibility but no longer changes behaviour.)
  void immediate;
  const reveal = { width: "3.5rem", opacity: 1 };

  return (
    <motion.span
      aria-hidden="true"
      initial={{ width: 0, opacity: 0 }}
      animate={reveal}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className={`block h-px bg-[#c7a468] ${center ? "mx-auto" : ""} ${className}`}
    />
  );
}
