"use client";

import { useState } from "react";
import type { AlbumEra } from "@/src/data/discography";

interface CoverArtworkProps {
  album: AlbumEra;
  className?: string;
  sizes?: "card" | "modal" | "thumb";
}

export function CoverArtwork({
  album,
  className = "",
  sizes = "card",
}: CoverArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(album.coverImage) && !imgFailed;

  if (showImage && album.coverImage) {
    return (
      <div
        className={`relative overflow-hidden bg-[#0B0B0E] ${className}`}
      >
        <img
          src={album.coverImage}
          alt={`${album.title} (${album.releaseYear}) cover artwork`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent"
        />
      </div>
    );
  }

  // Bespoke museum-grade vinyl sleeve fallback for eras without raster images
  const isThumb = sizes === "thumb";

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#0A0A0D] ${
        isThumb ? "p-2" : "p-5"
      } ${className}`}
      style={{ backgroundImage: album.accentGradient }}
    >
      {/* Subtle concentric vinyl groove rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-10 -bottom-10 h-[85%] w-[85%] opacity-25"
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="0.75"
        />
        <circle
          cx="100"
          cy="100"
          r="76"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="0.6"
        />
        <circle
          cx="100"
          cy="100"
          r="60"
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="0.6"
        />
        <circle
          cx="100"
          cy="100"
          r="44"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.6"
        />
        <circle
          cx="100"
          cy="100"
          r="24"
          fill="none"
          stroke={album.accentColor}
          strokeOpacity="0.6"
          strokeWidth="1"
        />
        <circle cx="100" cy="100" r="6" fill="rgba(255,255,255,0.35)" />
      </svg>

      {!isThumb ? (
        <>
          <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-[0.2em] text-zinc-400">
            <span>{album.catalogNo}</span>
            <span>{album.releaseYear}</span>
          </div>

          <div className="relative z-10 mt-auto pt-8">
            <div
              className="mb-2.5 h-px w-8"
              style={{ backgroundColor: album.accentColor }}
            />
            <p className="font-serif text-xl sm:text-2xl font-medium leading-tight tracking-tight text-[#FAFAFA]">
              {album.title}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-zinc-400">
              XO Archive Edition
            </p>
          </div>
        </>
      ) : (
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <span className="font-serif text-xs font-medium text-zinc-200">
            XO
          </span>
        </div>
      )}
    </div>
  );
}
