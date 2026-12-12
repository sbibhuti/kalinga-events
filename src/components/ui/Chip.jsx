import React from "react";

export function Chip({ as: Element = "span", className = "", ...props }) {
  return <Element className={className} {...props} />;
}
