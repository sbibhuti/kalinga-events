import React from "react";

export function SectionHeading({
  label,
  samarkanAccent,
  title,
  subtitle,
  align = "center",
  className = "",
}) {
  const isCentered = align === "center";

  return (
    <div
      className={`${
        isCentered ? "mx-auto max-w-3xl text-center" : "text-left"
      } ${className}`}
    >
      {(samarkanAccent || label) && (
        <div
          className={`mb-3 flex flex-wrap items-center gap-3 ${
            isCentered ? "justify-center" : "justify-start"
          }`}
        >
          {samarkanAccent && (
            <span className="font-samarkan text-lg sm:text-xl text-accent tracking-wide">
              {samarkanAccent}
            </span>
          )}
          {samarkanAccent && label && (
            <span
              className="h-1 w-1 rounded-full bg-gold-primary/60"
              aria-hidden="true"
            />
          )}
          {label && (
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-accent">
              {label}
            </span>
          )}
        </div>
      )}

      <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.14] text-primary">
        {title}
      </h2>

      {/* Minimal gold hairline accent */}
      <div
        className={`mt-5 flex items-center gap-2 ${
          isCentered ? "justify-center" : "justify-start"
        }`}
        aria-hidden="true"
      >
        <span className="h-px w-10 bg-linear-to-r from-transparent to-gold-primary" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold-primary" />
        <span className="h-px w-10 bg-linear-to-l from-transparent to-gold-primary" />
      </div>

      {subtitle && (
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
