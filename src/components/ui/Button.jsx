import React from "react";
import { cn } from "../../utils/cn";

const BASE_CLASS_NAME =
  "inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer  transition-colors";

const variants = {
  default: "",
  primary:
    "gap-2 rounded-full bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep font-semibold uppercase text-obsidian shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5",
  secondary:
    "gap-2 rounded-full border border-gold-subtle bg-bg-card font-semibold uppercase text-primary hover:border-gold-strong hover:text-accent ",
  ghost: "gap-2 text-accent",
  icon: "rounded-full",
};

const sizes = {
  default: "",
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-2.5 text-xs",
  lg: "px-7 py-3.5 text-sm",
  icon: "h-10 w-10",
};

export function Button({
  type = "button",
  variant = "default",
  size = "default",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASS_NAME, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
