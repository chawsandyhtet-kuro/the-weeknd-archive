"use client";

import { useEffect } from "react";
import { Play, Trash2, X } from "lucide-react";
import {
  type AlbumEra,
  type Track,
  formatSeconds,
} from "@/src/data/discography";
import { CoverArtwork } from "./CoverArtwork";

export interface SavedTrackEntry {
  track: Track;
  album: AlbumEra;
}

interface SavedSetlistDrawerProps {
  isOpen: boolean;
  entries: SavedTrackEntry[];
  onClose: () => void;
  onRemoveTrack: (trackId: string) => void;
  onClearAll: () => void;
  onPlayFromSetlist: (album: AlbumEra, trackId: string) => void;
}

export function SavedSetlistDrawer({
  isOpen,
  entries,
  onClose,
  onRemoveTrack,
  onClearAll,
  onPlayFromSetlist,
}: SavedSetlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalSeconds = entries.reduce(
    (sum, item) => sum + item.track.durationSeconds,
    0
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Setlist"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-white/[0.1] bg-[#0B0B0F] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#E11D48]">
              Personal Archive
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#FAFAFA]">
              Saved Setlist
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Saved Setlist"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111115] text-zinc-300 transition-colors hover:border-[#E11D48]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#E11D48]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary Strip */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#08080C] px-6 py-3 text-xs text-zinc-400 font-mono tabular-nums">
          <span>
            {entries.length} {entries.length === 1 ? "Track" : "Tracks"} Saved
          </span>
          <span>Runtime {formatSeconds(totalSeconds)}</span>
        </div>

        {/* Track List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-2xl text-zinc-200">
                Your nocturnal setlist is empty.
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-400">
                Open any album in the archive and tap the heart icon beside a
                track to curate your personal collection.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {entries.map(({ track, album }) => (
                <div
                  key={track.id}
                  className="flex items-center justify-between gap-3 py-3.5"
                >
                  <button
                    type="button"
                    onClick={() => onPlayFromSetlist(album, track.id)}
                    className="group flex min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-white/[0.08]">
                      <CoverArtwork
                        album={album}
                        sizes="thumb"
                        className="h-full w-full"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 transition-opacity group-hover:opacity-100">
                        <Play className="h-3.5 w-3.5 text-white" />
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#FAFAFA] group-hover:text-[#FF1E42] transition-colors">
                        {track.title}
                      </p>
                      <p className="truncate text-xs text-zinc-400">
                        {album.title} · {album.releaseYear}
                      </p>
                    </div>
                  </button>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {track.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveTrack(track.id)}
                      aria-label={`Remove ${track.title} from Saved Setlist`}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.06] text-zinc-400 transition-colors hover:border-[#E11D48]/60 hover:text-[#FF1E42] focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {entries.length > 0 && (
          <div className="border-t border-white/[0.08] px-6 py-4">
            <button
              type="button"
              onClick={onClearAll}
              className="w-full rounded-lg border border-white/[0.1] bg-[#111115] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:border-[#E11D48]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#E11D48]"
            >
              Clear Setlist
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
