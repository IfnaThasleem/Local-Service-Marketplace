import React from "react";

// Avatar component with optional fallback
export function Avatar({ src, alt, size = "md", className }) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div
      className={`relative rounded-full overflow-hidden ${sizes[size]} ${className}`}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <AvatarFallback>{alt ? alt[0].toUpperCase() : "A"}</AvatarFallback>
      )}
    </div>
  );
}

// Fallback if no image is provided
export function AvatarFallback({ children }) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium">
      {children}
    </div>
  );
}
