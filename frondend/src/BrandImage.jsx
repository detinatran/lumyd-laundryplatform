import React from "react";

export default function BrandImage({ className = "", alt = "Lumyd" }) {
  return <img className={className} src="/logo.jpg" alt={alt} />;
}
