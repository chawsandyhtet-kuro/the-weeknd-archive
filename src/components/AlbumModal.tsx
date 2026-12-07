"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ExternalLink,
  Heart,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from "lucide-react";
import {
  type AlbumEra,
  type Track,
  formatSeconds,
  getAlbumTotalDuration,
} from "@/src/data/discography";
import { CoverArtwork } from "./CoverArtwork";

interface AlbumModalProps {
  album: AlbumEra | null;
  initialTrackId?: string | null;
  savedTrackIds: string[];
  onToggleSaveTrack: (track: Track, album: AlbumEra) => void;
  onClose: () => void;
}

const EQ_BAR_DURATIONS = [
  0.75, 0.52, 0.9, 0.64, 0.82, 0.58, 0.95, 0.68, 0.78, 0.55, 0.88, 0.62, 0.84,
  0.57, 0.72, 0.66,
];

export function AlbumModal({
  album,
  initialTrackId = null,
  savedTrackIds,
  onToggleSaveTrack,
  onClose,
}: AlbumModalProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [activeTrackId, setActiveTrackId] = useState<string | null>(() => {
    if (!album) return null;
    const matched =
      (initialTrackId && album.tracks.find((t) => t.id === initialTrackId)) ||
      album.tracks[0];
    return matched?.id ?? null;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [previewDuration, setPreviewDuration] = useState(30);
  const [audioError, setAudioError] = useState<string | null>(null);

  const activeTrack = useMemo(() => {
    if (!album) return null;
    return (
      album.tracks.find((t) => t.id === activeTrackId) || album.tracks[0] || null
    );
  }, [album, activeTrackId]);

  // Auto-play when opened with a specific initialTrackId
  useEffect(() => {
    if (!album || !initialTrackId || !audioRef.current || !activeTrack?.previewUrl) {
      return;
    }
    const audio = audioRef.current;
    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Browser blocked autoplay before direct click on audio controls
        setIsPlaying(false);
      });
    }
  }, [album, initialTrackId, activeTrack?.previewUrl]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!album) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [album, onClose]);

  if (!album) return null;

  const playTrackNow = (track: Track) => {
    setAudioError(null);
    const audio = audioRef.current;
    if (!audio) return;

    if (activeTrack?.id === track.id) {
      if (audio.paused) {
        audio.play().catch(() => setAudioError("Tap Play to start audio preview."));
      } else {
        audio.pause();
      }
      return;
    }

    setActiveTrackId(track.id);
    setCurrentTime(0);

    if (track.previewUrl) {
      audio.src = track.previewUrl;
      audio.load();
      audio.play().catch(() => setAudioError("Tap Play to start audio preview."));
    }
  };

  const handleTogglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio || !activeTrack?.previewUrl) return;
    setAudioError(null);
    if (audio.paused) {
      if (!audio.src || audio.src !== activeTrack.previewUrl) {
        audio.src = activeTrack.previewUrl;
        audio.load();
      }
      audio.play().catch(() => setAudioError("Unable to play preview in this browser."));
    } else {
      audio.pause();
    }
  };

  const handleSkip = (direction: -1 | 1) => {
    if (!activeTrack) return;
    const currentIndex = album.tracks.findIndex((t) => t.id === activeTrack.id);
    const nextIndex =
      (currentIndex + direction + album.tracks.length) % album.tracks.length;
    const nextTrack = album.tracks[nextIndex];
    setActiveTrackId(nextTrack.id);
    setCurrentTime(0);
    setAudioError(null);

    const audio = audioRef.current;
    if (audio && nextTrack.previewUrl) {
      audio.src = nextTrack.previewUrl;
      audio.load();
      audio.play().catch(() => setIsPlaying(false));
    }
  };

  const handleScrub = (nextSeconds: number) => {
    setCurrentTime(nextSeconds);
    if (audioRef.current) {
      audioRef.current.currentTime = nextSeconds;
    }
  };

  const effectiveDuration = previewDuration > 0 ? previewDuration : 30;
  const progressPercent = Math.min(100, (currentTime / effectiveDuration) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="album-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Real HTML5 Audio Element */}
      <audio
        ref={audioRef}
        src={activeTrack?.previewUrl}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration;
          if (Number.isFinite(d) && d > 0) setPreviewDuration(d);
        }}
        onEnded={() => handleSkip(1)}
        onError={() => {
          setIsPlaying(false);
          setAudioError("Preview unavailable — open full track externally.");
        }}
      />

      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/[0.1] bg-[#0B0B0F] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <span className="font-mono text-[#E11D48]">{album.catalogNo}</span>
            <span aria-hidden="true">·</span>
            <span className="uppercase tracking-[0.2em]">
              {album.eraLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close album details"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111115] text-zinc-300 transition-colors hover:border-[#E11D48]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content Grid */}
        <div className="grid flex-1 grid-cols-1 gap-8 overflow-y-auto p-5 sm:p-7 lg:grid-cols-12">
          {/* Left Column: Cover + Era Lore */}
          <div className="space-y-6 lg:col-span-5">
            <div className="aspect-square w-full overflow-hidden rounded-lg border border-white/[0.08]">
              <CoverArtwork album={album} sizes="modal" className="h-full w-full" />
            </div>

            <div>
              <h2
                id="album-modal-title"
                className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#FAFAFA]"
              >
                {album.title}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400 font-mono tabular-nums">
                <span>{album.releaseDate}</span>
                <span aria-hidden="true">·</span>
                <span>{album.tracks.length} Tracks</span>
                <span aria-hidden="true">·</span>
                <span>{getAlbumTotalDuration(album.tracks)}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">{album.label}</p>
            </div>

            {/* Era Aesthetic & Lore Notes */}
            <div className="space-y-4 border-t border-white/[0.08] pt-5">
              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
                  Sonic Direction
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {album.sonicDirection}
                </p>
              </div>

              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
                  Visual Aesthetic
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {album.visualAesthetic}
                </p>
              </div>

              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
                  Archive Notes
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                  {album.loreNotes}
                </p>
              </div>

              <div>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
                  Standout Singles
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">
                  {album.standoutSingles.join(" · ")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Full Tracklist */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h3 className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-300">
                Complete Tracklist — Click Any Song to Play
              </h3>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                {album.tracks.length} Entries
              </span>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {album.tracks.map((track) => {
                const isActive = activeTrack?.id === track.id;
                const isSaved = savedTrackIds.includes(track.id);

                return (
                  <div
                    key={track.id}
                    className={`group flex items-center justify-between gap-2.5 px-2.5 py-3 transition-colors duration-150 sm:px-3 ${
                      isActive
                        ? "bg-[#E11D48]/[0.1]"
                        : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => playTrackNow(track)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border font-mono text-xs tabular-nums transition-colors ${
                          isActive
                            ? "border-[#E11D48] bg-[#E11D48]/15 text-[#FF1E42]"
                            : "border-white/[0.08] bg-[#111115] text-zinc-400 group-hover:border-[#E11D48]/50 group-hover:text-white"
                        }`}
                      >
                        {isActive && isPlaying ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : isActive ? (
                          <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                        ) : (
                          <span className="group-hover:hidden">
                            {track.number.toString().padStart(2, "0")}
                          </span>
                        )}
                        {!isActive && (
                          <Play className="hidden h-3.5 w-3.5 translate-x-[1px] group-hover:block" />
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`truncate text-sm font-medium ${
                              isActive ? "text-[#FAFAFA]" : "text-zinc-200"
                            }`}
                          >
                            {track.title}
                          </span>
                          {track.isSingle && (
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E11D48]">
                              Single
                            </span>
                          )}
                        </div>
                        {track.featuredArtists &&
                          track.featuredArtists.length > 0 && (
                            <p className="truncate text-xs text-zinc-500">
                              feat. {track.featuredArtists.join(", ")}
                            </p>
                          )}
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono text-xs text-zinc-400 tabular-nums">
                        {track.duration}
                      </span>

                      {track.appleMusicUrl && (
                        <a
                          href={track.appleMusicUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${track.title} on Apple Music`}
                          title="Open full track"
                          className="flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.06] text-zinc-400 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onToggleSaveTrack(track, album)}
                        aria-label={
                          isSaved
                            ? `Remove ${track.title} from Saved Setlist`
                            : `Save ${track.title} to Saved Setlist`
                        }
                        aria-pressed={isSaved}
                        className={`flex h-9 w-9 items-center justify-center rounded-md border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
                          isSaved
                            ? "border-[#E11D48]/60 bg-[#E11D48]/15 text-[#FF1E42]"
                            : "border-white/[0.06] bg-transparent text-zinc-500 hover:border-white/20 hover:text-zinc-200"
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Audio Preview & Visualizer Bar */}
        {activeTrack && (
          <div className="border-t border-white/[0.1] bg-[#08080C] px-5 py-3.5 sm:px-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Track Identity + Equalizer */}
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-9 items-end gap-[3px] rounded-md border border-white/[0.08] bg-[#111115] px-2.5 py-2">
                  {EQ_BAR_DURATIONS.slice(0, 10).map((dur, index) => (
                    <span
                      key={index}
                      className={`w-[2px] rounded-full bg-[#E11D48] ${
                        isPlaying ? "eq-bar" : ""
                      }`}
                      style={{
                        height: "18px",
                        animationDuration: `${dur}s`,
                        animationDelay: `${(index % 5) * 0.09}s`,
                        transform: isPlaying ? undefined : "scaleY(0.25)",
                      }}
                    />
                  ))}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#E11D48]" />
                    <p className="truncate text-sm font-medium text-[#FAFAFA]">
                      {activeTrack.title}
                    </p>
                  </div>
                  <p className="truncate text-xs text-zinc-400">
                    {audioError
                      ? audioError
                      : `${album.title} · Audio Preview`}
                  </p>
                </div>
              </div>

              {/* Playback Controls, Scrubber & External Link */}
              <div className="flex flex-1 flex-col gap-2 sm:max-w-md">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleSkip(-1)}
                      aria-label="Previous track"
                      className="flex h-9 w-9 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                    >
                      <SkipBack className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleTogglePlayPause}
                      aria-label={isPlaying ? "Pause preview" : "Play preview"}
                      className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E11D48] bg-[#E11D48]/15 text-[#FAFAFA] transition-all hover:bg-[#E11D48] hover:shadow-[0_0_16px_rgba(225,29,72,0.5)] focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 translate-x-[1px]" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSkip(1)}
                      aria-label="Next track"
                      className="flex h-9 w-9 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                    >
                      <SkipForward className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {formatSeconds(currentTime)} /{" "}
                      {formatSeconds(effectiveDuration)}
                    </span>
                    {activeTrack.appleMusicUrl && (
                      <a
                        href={activeTrack.appleMusicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-white/[0.1] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-200 transition-colors hover:border-[#E11D48]/60 hover:text-white"
                      >
                        <span>Open</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Progress Scrubber */}
                <div className="relative flex items-center">
                  <input
                    type="range"
                    aria-label="Audio preview progress"
                    min={0}
                    max={effectiveDuration}
                    step={0.5}
                    value={currentTime}
                    onChange={(e) => handleScrub(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-[#E11D48]"
                    style={{
                      background: `linear-gradient(to right, #E11D48 ${progressPercent}%, rgba(255,255,255,0.12) ${progressPercent}%)`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
