"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Bookmark, Menu, Play, Search, X } from "lucide-react";
import {
  DISCOGRAPHY_ERAS,
  ERA_FILTERS,
  FEATURED_SINGLES_INDEX,
  type AlbumEra,
  type EraId,
  type Track,
  getAlbumTotalDuration,
} from "@/src/data/discography";
import { CoverArtwork } from "./CoverArtwork";
import { AlbumModal } from "./AlbumModal";
import {
  SavedSetlistDrawer,
  type SavedTrackEntry,
} from "./SavedSetlistDrawer";

const STORAGE_KEY = "after-hours-saved-tracks";

export function ArchiveClient() {
  const [selectedEra, setSelectedEra] = useState<"all" | EraId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAlbum, setActiveAlbum] = useState<AlbumEra | null>(null);
  const [initialTrackId, setInitialTrackId] = useState<string | null>(null);
  const [savedTrackIds, setSavedTrackIds] = useState<string[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Hydrate saved tracks from localStorage safely
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setSavedTrackIds(parsed.filter((id) => typeof id === "string"));
          }
        }
      } catch {
        // Ignore storage read errors in restricted environments
      }
    });
  }, []);

  const persistSavedIds = (nextIds: string[]) => {
    setSavedTrackIds(nextIds);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
    } catch {
      // Ignore storage write errors
    }
  };

  const handleToggleSaveTrack = (track: Track) => {
    const exists = savedTrackIds.includes(track.id);
    const next = exists
      ? savedTrackIds.filter((id) => id !== track.id)
      : [...savedTrackIds, track.id];
    persistSavedIds(next);
  };

  const handleRemoveSavedTrack = (trackId: string) => {
    persistSavedIds(savedTrackIds.filter((id) => id !== trackId));
  };

  const handleClearSaved = () => {
    persistSavedIds([]);
  };

  // Resolve full track + album objects for the Saved Setlist drawer
  const savedEntries: SavedTrackEntry[] = useMemo(() => {
    const list: SavedTrackEntry[] = [];
    for (const id of savedTrackIds) {
      for (const album of DISCOGRAPHY_ERAS) {
        const track = album.tracks.find((t) => t.id === id);
        if (track) {
          list.push({ track, album });
          break;
        }
      }
    }
    return list;
  }, [savedTrackIds]);

  const totalCatalogTracks = useMemo(
    () =>
      DISCOGRAPHY_ERAS.reduce((sum, album) => sum + album.tracks.length, 0),
    []
  );

  // Filter albums by selected era and real-time search query
  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return DISCOGRAPHY_ERAS.filter((album) => {
      if (selectedEra !== "all" && album.eraId !== selectedEra) {
        return false;
      }
      if (!q) return true;

      const albumMatch =
        album.title.toLowerCase().includes(q) ||
        album.eraLabel.toLowerCase().includes(q) ||
        album.releaseYear.includes(q) ||
        album.sonicDirection.toLowerCase().includes(q) ||
        album.standoutSingles.some((s) => s.toLowerCase().includes(q));

      const trackMatch = album.tracks.some(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.featuredArtists &&
            t.featuredArtists.some((artist) =>
              artist.toLowerCase().includes(q)
            ))
      );

      return albumMatch || trackMatch;
    }).map((album) => {
      if (!q) return { album, matchedTracks: [] as Track[] };
      const matchedTracks = album.tracks.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.featuredArtists &&
            t.featuredArtists.some((artist) =>
              artist.toLowerCase().includes(q)
            ))
      );
      return { album, matchedTracks };
    });
  }, [selectedEra, searchQuery]);

  const openAlbumModal = (album: AlbumEra, trackId: string | null = null) => {
    setInitialTrackId(trackId);
    setActiveAlbum(album);
  };

  const handleOpenSingle = (albumId: string, trackId: string) => {
    const found = DISCOGRAPHY_ERAS.find((a) => a.id === albumId);
    if (found) {
      openAlbumModal(found, trackId);
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#FAFAFA]">
      {/* Subtle Crimson Atmospheric Top Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 0%, rgba(225, 29, 72, 0.12), transparent 72%)",
        }}
      />

      {/* 3-ZONE TOP BAR CONTRACT */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#050507]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#spotlight"
            className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#FAFAFA] whitespace-nowrap shrink-0 transition-colors hover:text-[#FF1E42]"
          >
            After Hours Archive
          </a>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400"
          >
            <a
              href="#spotlight"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FAFAFA]"
            >
              Spotlight
            </a>
            <a
              href="#archive"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FAFAFA]"
            >
              Discography
            </a>
            <a
              href="#singles"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FAFAFA]"
            >
              Singles
            </a>
            <a
              href="#lore"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FAFAFA]"
            >
              Era Notes
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="flex h-9 items-center gap-2 rounded-md border border-[#E11D48]/60 bg-[#111115] px-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#FAFAFA] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#E11D48] hover:bg-[#E11D48]/15 hover:shadow-[0_0_20px_rgba(225,29,72,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#E11D48]" />
              <span>Setlist</span>
              <span className="font-mono text-[11px] text-zinc-300 tabular-nums">
                ({savedTrackIds.length})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/[0.08] bg-[#111115] text-zinc-300 md:hidden focus-visible:outline-2 focus-visible:outline-[#E11D48]"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-white/[0.08] bg-[#08080C] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-300">
              <a
                href="#spotlight"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 transition-colors hover:text-[#FF1E42]"
              >
                Spotlight
              </a>
              <a
                href="#archive"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 transition-colors hover:text-[#FF1E42]"
              >
                Discography
              </a>
              <a
                href="#singles"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 transition-colors hover:text-[#FF1E42]"
              >
                Singles
              </a>
              <a
                href="#lore"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 transition-colors hover:text-[#FF1E42]"
              >
                Era Notes
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="relative z-10">
        {/* HERO ERA SPOTLIGHT */}
        <section
          id="spotlight"
          className="relative overflow-hidden border-b border-white/[0.08] bg-[#000000]"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Column: Editorial Typography & Red Outline CTA */}
            <div className="relative z-20 flex flex-col justify-between px-4 py-14 sm:px-6 sm:py-20 lg:col-span-6 lg:px-8 lg:py-24">
              {/* Subtle XO Corner Monogram */}
              <div className="flex items-center gap-4">
                <span className="font-serif text-lg tracking-[0.28em] text-[#E11D48] font-semibold">
                  XO
                </span>
                <span className="h-px w-8 bg-white/15" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-400">
                  The Definitive Abel Tesfaye Collection
                </span>
              </div>

              <div className="my-10 lg:my-14">
                <h1
                  className="font-serif font-medium tracking-[-0.02em] leading-[0.94] text-[#FAFAFA]"
                  style={{
                    fontSize: "clamp(3.25rem, 6.2vw, 5.5rem)",
                    textWrap: "balance",
                  }}
                >
                  After Hours
                </h1>

                <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-zinc-400">
                  A nocturnal discography and era index tracing Abel
                  Tesfaye&apos;s sonic evolution from Toronto&apos;s 2011
                  mixtape shadows to synth-wave purgatory and the final curtain.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#archive"
                    className="inline-flex items-center gap-3 border border-[#E11D48] bg-transparent px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#FAFAFA] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E11D48] hover:shadow-[0_0_28px_rgba(225,29,72,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                  >
                    <span>Enter Archive</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openAlbumModal(DISCOGRAPHY_ERAS[0], "ah-13")}
                    className="inline-flex items-center gap-2 border border-white/[0.12] bg-[#111115] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                  >
                    <Play className="h-3.5 w-3.5 text-[#E11D48]" />
                    <span>Play Title Track</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-zinc-500 font-mono tabular-nums">
                <span>2011 — 2025</span>
                <span aria-hidden="true">·</span>
                <span>XO / Republic Records</span>
              </div>
            </div>

            {/* Right Column: User-Selected Crimson Motion-Blur Portrait Fading Into Black */}
            <div className="relative flex min-h-[420px] items-end justify-center overflow-hidden bg-[#000000] sm:min-h-[520px] lg:col-span-6 lg:min-h-full">
              <img
                src="/assets/aistudio/image_5b44fb7c.png"
                alt="The Weeknd red-lit profile portrait"
                referrerPolicy="no-referrer"
                className="h-full max-h-[680px] w-full object-contain object-bottom lg:object-cover lg:object-[50%_62%]"
              />
              {/* Seamless obsidian & pure black fades */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000000] via-transparent to-[#000000]/75"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-[#000000]/80"
              />
            </div>
          </div>

          {/* Archival Index Strip Below Hero Split */}
          <div className="border-t border-white/[0.08] bg-[#08080B]">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/[0.06] sm:grid-cols-4 sm:divide-y-0">
              <div className="px-4 py-4 sm:px-6 lg:px-8">
                <p className="font-mono text-lg sm:text-xl font-medium text-[#FAFAFA] tabular-nums">
                  {DISCOGRAPHY_ERAS.length}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Studio Eras
                </p>
              </div>
              <div className="px-4 py-4 sm:px-6 lg:px-8">
                <p className="font-mono text-lg sm:text-xl font-medium text-[#FAFAFA] tabular-nums">
                  {totalCatalogTracks}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Cataloged Tracks
                </p>
              </div>
              <div className="px-4 py-4 sm:px-6 lg:px-8">
                <p className="font-mono text-lg sm:text-xl font-medium text-[#FAFAFA] tabular-nums">
                  2011–2025
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Chronology
                </p>
              </div>
              <div className="px-4 py-4 sm:px-6 lg:px-8">
                <p className="font-mono text-lg sm:text-xl font-medium text-[#FAFAFA] tabular-nums">
                  {savedTrackIds.length}
                </p>
                <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-zinc-500">
                  Saved to Setlist
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE ERA FILTER BAR & ARCHIVE SECTION */}
        <section id="archive" className="scroll-mt-14">
          <div className="border-b border-white/[0.08] bg-[#050507]/95 backdrop-blur-md md:sticky md:top-14 md:z-30">
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                {/* Era Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter discography by era"
                  className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
                >
                  {ERA_FILTERS.map((era) => {
                    const active = selectedEra === era.id;
                    return (
                      <button
                        key={era.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedEra(era.id)}
                        className={`whitespace-nowrap shrink-0 rounded-md border px-3 py-2 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48] ${
                          active
                            ? "border-[#E11D48] bg-[#E11D48]/15 text-[#FAFAFA] shadow-[0_0_16px_rgba(225,29,72,0.22)]"
                            : "border-white/[0.08] bg-[#111115] text-zinc-400 hover:border-white/20 hover:text-zinc-100"
                        }`}
                      >
                        {era.label}
                      </button>
                    );
                  })}
                </div>

                {/* Real-time Search Input */}
                <div className="relative w-full lg:w-72 shrink-0">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search albums, tracks, artists..."
                    aria-label="Search albums, tracks, and featured artists"
                    className="h-10 w-full rounded-md border border-white/[0.1] bg-[#111115] pl-9 pr-8 text-xs text-[#FAFAFA] placeholder:text-zinc-500 focus:border-[#E11D48] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ALBUM & ERA GRID */}
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-400">
                  Discography Index
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#FAFAFA]">
                  Cataloged Eras
                </h2>
              </div>
              <p className="font-mono text-xs text-zinc-400 tabular-nums">
                Showing {filteredResults.length} of {DISCOGRAPHY_ERAS.length}{" "}
                Releases
              </p>
            </div>

            {filteredResults.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#111115] px-6 py-16 text-center">
                <p className="font-serif text-2xl text-[#FAFAFA]">
                  No releases match your filter.
                </p>
                <p className="mt-2 max-w-md text-sm text-zinc-400">
                  Try clearing your search term or switching back to all
                  cataloged eras.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEra("all");
                    setSearchQuery("");
                  }}
                  className="mt-6 rounded-md border border-[#E11D48] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAFAFA] transition-colors hover:bg-[#E11D48]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredResults.map(({ album, matchedTracks }) => {
                  const previewTracks =
                    matchedTracks.length > 0
                      ? matchedTracks.slice(0, 3)
                      : album.tracks.filter((t) => t.isSingle).slice(0, 3);

                  const cardTracks =
                    previewTracks.length > 0
                      ? previewTracks
                      : album.tracks.slice(0, 3);

                  return (
                    <article
                      key={album.id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#111115] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#E11D48]/55 hover:shadow-[0_14px_40px_-14px_rgba(225,29,72,0.32)]"
                    >
                      {/* Clickable Cover & Header Area -> Opens Full Album Modal */}
                      <button
                        type="button"
                        onClick={() => openAlbumModal(album, null)}
                        className="flex flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                      >
                        <div className="aspect-square w-full overflow-hidden border-b border-white/[0.08]">
                          <CoverArtwork
                            album={album}
                            sizes="card"
                            className="h-full w-full"
                          />
                        </div>

                        <div className="px-5 pt-5">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-400 tabular-nums">
                            <span className="truncate uppercase tracking-[0.16em]">
                              {album.eraLabel}
                            </span>
                            <span className="shrink-0 text-[#E11D48]">
                              {album.releaseYear}
                            </span>
                          </div>

                          <h3 className="mt-2 font-serif text-2xl font-medium leading-snug tracking-tight text-[#FAFAFA] transition-colors group-hover:text-[#FF1E42]">
                            {album.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                            {album.sonicDirection}
                          </p>
                        </div>
                      </button>

                      {/* Directly Clickable Song Rows Inside Card */}
                      <div className="mt-4 px-5">
                        <p className="mb-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                          {matchedTracks.length > 0
                            ? "Matched Tracks"
                            : "Key Tracks"}
                        </p>
                        <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                          {cardTracks.map((track) => (
                            <button
                              key={track.id}
                              type="button"
                              onClick={() => openAlbumModal(album, track.id)}
                              className="flex w-full items-center justify-between gap-2 py-2 text-left text-xs text-zinc-300 transition-colors hover:text-[#FF1E42] focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <Play className="h-3 w-3 shrink-0 text-[#E11D48]" />
                                <span className="truncate">{track.title}</span>
                              </span>
                              <span className="shrink-0 font-mono text-[11px] text-zinc-500 tabular-nums">
                                {track.duration}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Inspect Footer Button */}
                      <div className="mt-auto border-t border-white/[0.06] px-5 py-3.5">
                        <button
                          type="button"
                          onClick={() => openAlbumModal(album, null)}
                          className="flex w-full items-center justify-between text-[11px] font-mono text-zinc-400 tabular-nums transition-colors hover:text-[#FAFAFA] focus-visible:outline-2 focus-visible:outline-[#E11D48]"
                        >
                          <span>
                            {album.tracks.length} Tracks ·{" "}
                            {getAlbumTotalDuration(album.tracks)}
                          </span>
                          <span className="font-sans font-medium uppercase tracking-[0.16em] text-[#E11D48]">
                            Inspect →
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* STANDOUT SINGLES INDEX */}
        <section
          id="singles"
          className="scroll-mt-14 border-t border-white/[0.08] bg-[#08080C]"
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-zinc-400">
                  Essential Recordings
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#FAFAFA]">
                  Standout Singles
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-zinc-400">
                Select any landmark recording below to open its parent era and
                launch the audio preview visualizer.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {FEATURED_SINGLES_INDEX.map((item) => (
                <button
                  key={item.trackId}
                  type="button"
                  onClick={() => handleOpenSingle(item.albumId, item.trackId)}
                  className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111115] p-5 text-left transition-all duration-150 hover:border-[#E11D48]/50 hover:bg-[#141419] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-zinc-400 tabular-nums">
                      <span className="uppercase tracking-[0.16em]">
                        {item.era}
                      </span>
                      <span className="text-[#E11D48]">{item.year}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAFAFA] transition-colors group-hover:text-[#FF1E42]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {item.note}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300 group-hover:text-[#FAFAFA]">
                    <Play className="h-3.5 w-3.5 text-[#E11D48]" />
                    <span>Open &amp; Play</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ERA AESTHETIC & LORE NOTES */}
        <section
          id="lore"
          className="scroll-mt-14 border-t border-white/[0.08] bg-[#050507]"
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#E11D48]">
                  Curatorial Notes
                </p>
                <h2
                  className="mt-2 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#FAFAFA]"
                  style={{ textWrap: "balance" }}
                >
                  From Shadowed Mixtapes to Final Sunlight
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Across eight studio chapters, Abel Tesfaye transformed
                  anonymous bedroom R&amp;B into serialized cinematic theater—each
                  era defined by distinct wardrobes, color palettes, and
                  synth architecture.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
                <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-6">
                  <p className="font-mono text-xs text-zinc-400">
                    2011 — 2018 · Chapters I–V
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAFAFA]">
                    The Nocturnal Ascent
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Beginning with the monochromatic haze of{" "}
                    <span className="italic text-zinc-200">Trilogy</span> and
                    neon isolation of{" "}
                    <span className="italic text-zinc-200">Kiss Land</span>, the
                    early catalog expanded into dark stadium pop on{" "}
                    <span className="italic text-zinc-200">
                      Beauty Behind the Madness
                    </span>{" "}
                    and electro-velvet reinvention on{" "}
                    <span className="italic text-zinc-200">Starboy</span>, before
                    retreating inward on{" "}
                    <span className="italic text-zinc-200">
                      My Dear Melancholy,
                    </span>
                    .
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#111115] p-6">
                  <p className="font-mono text-xs text-[#E11D48]">
                    2020 — 2025 · Chapters VI–VIII
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAFAFA]">
                    The Final Trilogy Arc
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Initiated by the crimson midnight of{" "}
                    <span className="italic text-zinc-200">After Hours</span>,
                    carried through the cobalt purgatory broadcast of{" "}
                    <span className="italic text-zinc-200">Dawn FM</span>, and
                    culminating in{" "}
                    <span className="italic text-zinc-200">
                      Hurry Up Tomorrow
                    </span>
                    —a three-album theatrical cycle closing the mythology of The
                    Weeknd.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-white/[0.08] bg-[#050507] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            After Hours Archive · The Weeknd Discography &amp; Era Index
          </p>
          <p className="font-mono tabular-nums">
            2011 – 2025 · Static Edition
          </p>
        </div>
      </footer>

      {/* ALBUM DETAIL MODAL */}
      <AlbumModal
        key={`${activeAlbum?.id ?? "closed"}-${initialTrackId ?? "default"}`}
        album={activeAlbum}
        initialTrackId={initialTrackId}
        savedTrackIds={savedTrackIds}
        onToggleSaveTrack={(track) => handleToggleSaveTrack(track)}
        onClose={() => {
          setActiveAlbum(null);
          setInitialTrackId(null);
        }}
      />

      {/* SAVED SETLIST DRAWER */}
      <SavedSetlistDrawer
        isOpen={isDrawerOpen}
        entries={savedEntries}
        onClose={() => setIsDrawerOpen(false)}
        onRemoveTrack={handleRemoveSavedTrack}
        onClearAll={handleClearSaved}
        onPlayFromSetlist={(album, trackId) => {
          setIsDrawerOpen(false);
          openAlbumModal(album, trackId);
        }}
      />
    </div>
  );
}
