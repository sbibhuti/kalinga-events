import React from "react";

export function AnchorLink({ className = "", ...props }) {
  return <a className={className} {...props} />;
}
