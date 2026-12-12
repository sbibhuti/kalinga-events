import React from "react";

export function Button({ type = "button", className = "", ...props }) {
  return <button type={type} className={className} {...props} />;
}
