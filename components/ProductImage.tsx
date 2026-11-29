"use client";

import { useState } from "react";

/**
 * Real product photo (transparent cut-out) on a soft tile.
 * Photos are served by DummyJSON's CDN, so they use none of the Vercel bandwidth quota.
 * If a photo ever fails to load, the category emoji is shown instead.
 */
export default function ProductImage({
  src, alt, emoji, hue, size = "md", eager = false, className = "",
}: { src: string; alt: string; emoji: string; hue: number; size?: "sm" | "md" | "lg"; eager?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  // Lifestyle photos (Unsplash) fill the tile; transparent product cut-outs sit on a soft background.
  const photo = src.includes("images.unsplash.com");
  const pad = size === "lg" ? "p-6 md:p-10" : size === "sm" ? "p-1.5" : "p-4";
  return (
    <div
      className={`relative grid aspect-square w-full place-items-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(circle at 50% 40%, #ffffff 0%, hsl(${hue} 40% 96%) 70%, hsl(${hue} 35% 92%) 100%)` }}
    >
      {failed ? (
        <span aria-hidden style={{ fontSize: size === "lg" ? 140 : size === "sm" ? 30 : 64 }}>{emoji}</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${photo ? "object-cover" : `object-contain ${pad}`}`}
          style={photo ? undefined : { filter: "drop-shadow(0 10px 12px rgba(0,0,0,.12))" }}
        />
      )}
    </div>
  );
}
