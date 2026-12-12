import React from "react";
import { cn } from "../../utils/cn";

const BASE_CLASS_NAME =
  "inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer";

const variants = {
  default: "",
  primary:
    "gap-2 rounded-full bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep font-semibold uppercase text-obsidian shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5",
  secondary:
    "gap-2 rounded-full border border-gold-primary/65 bg-black/35 font-semibold uppercase text-ivory backdrop-blur-sm transition-all duration-300 hover:border-gold-champagne hover:bg-gold-primary/15 hover:-translate-y-0.5",
  outline:
    "gap-2 rounded-full border border-gold-primary/55 text-accent transition-all duration-300 hover:bg-accent hover:text-primary",
  ghost: "gap-2 text-accent",
  icon: "rounded-full transition-colors",
};

const sizes = {
  default: "",
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm",
  icon: "h-9 w-9",
};

export function AnchorLink({
  variant = "default",
  size = "default",
  className = "",
  ...props
}) {
  return (
    <a
      className={cn(BASE_CLASS_NAME, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
