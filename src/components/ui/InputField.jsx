import React from "react";

const BASE_CLASS_NAME =
  "w-full rounded-xl border border-gold-subtle bg-bg-main px-4 py-3 text-sm text-primary placeholder:text-muted/70 transition-colors duration-200 focus:outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary";

export function InputField({
  as: Element = "input",
  className = "",
  ...props
}) {
  return (
    <Element
      className={`${BASE_CLASS_NAME} ${className}`.trim()}
      {...props}
    />
  );
}
