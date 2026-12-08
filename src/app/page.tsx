"use client";

import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import clsx from "clsx";

import { SearchIcon } from "@/components/icons";
import { PriceTiers } from "@/components/price-tiers";
import { FEELING_PRESETS, FOOD_TAGS, normalizeText, tagMatches } from "@/lib/catalog";
import { placeArea, stallCode, stallTone } from "@/lib/stall";
import type { Place } from "@/lib/store";
import { useFoodStore } from "@/lib/store";

const SORTS = [
  { key: "rating", label: "Rating" },
  { key: "newest", label: "Terbaru" },
  { key: "votes", label: "Vote" },
] as const;

type SortKey = (typeof SORTS)[number]["key"];

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function Stall({
  place,
  index,
  voteCount,
  feature,
  span,
}: {
  place: Place;
  index: number;
  voteCount: number;
  feature?: boolean;
  span?: number;
}) {
  return (
    <Link
      href={`/place/${place.id}`}
      className={clsx("stall", feature && "stall-feature", span && "stall-fill")}
      style={{ "--i": index, "--span": span } as React.CSSProperties}
    >
      <div className={`sign sign-${stallTone(place.id)}`}>
        <div className="sign-meta">
          <span>Kios {stallCode(index)}</span>
          <span>{feature ? "Pilihan redaksi" : placeArea(place)}</span>
        </div>
        <div className="sign-name">{place.name}</div>
      </div>
      <div className="stall-body">
        {feature && <p className="stall-desc">{place.description}</p>}
        <div className="stall-row">
          <span>
            Rating {place.rating.toFixed(1)} dari 5, {voteCount} vote
          </span>
          <PriceTiers range={place.priceRange} />
        </div>
        <div className="tags">{place.tags.slice(0, 4).join(", ")}</div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const places = useFoodStore((state) => state.places);
  const votes = useFoodStore((state) => state.votes);
  const [query, setQuery] = useState("");
  const [activeFeelings, setActiveFeelings] = useState<string[]>([]);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("rating");

  const results = useMemo(() => {
    let filtered = places;

    if (query.trim()) {
      const q = normalizeText(query);
      filtered = filtered.filter(
        (p) => normalizeText(p.name).includes(q) || p.tags?.some((t) => normalizeText(t).includes(q)),
      );
    }

    if (activeFeelings.length > 0) {
      filtered = filtered.filter((p) => activeFeelings.some((f) => tagMatches(p.tags ?? [], [f])));
    }

    if (activeTags.length > 0) {
      filtered = filtered.filter((p) => activeTags.every((t) => p.tags?.includes(t)));
    }

    const sorted = [...filtered];
    if (sortKey === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortKey === "newest") sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (sortKey === "votes") sorted.sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0));

    return sorted;
  }, [places, votes, query, activeFeelings, activeTags, sortKey]);

  const lastSpan = results.length === 1 ? 3 : results.length > 2 ? [3, 2, 1][(results.length - 3) % 3] : 1;

  const isPathAfter = (i: number) => i === 1 || (i > 1 && (i - 1) % 3 === 0);

  return (
    <div>
      <section className="hero">
        <h1 className="display">
          <span className="hero-line">
            <span>Temukan warung</span>
          </span>
          <span className="hero-line">
            <span>sesuai mood</span>
          </span>
          <span className="hero-line">
            <span>kamu</span>
          </span>
        </h1>
        <p>Satu denah pasar. Pilih feeling atau tag, lalu jalan ke kios.</p>

        <div className="searchbar">
          <SearchIcon />
          <label htmlFor="place-search" className="sr-only">
            Cari warung berdasarkan nama atau tag
          </label>
          <input
            id="place-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari soto, mie ayam, kopi"
            className="field"
          />
        </div>
      </section>

      <section className="legend" aria-label="Penyaring denah">
        <div className="legend-row">
          <span className="legend-title">Feeling</span>
          {FEELING_PRESETS.map((f) => {
            const tag = f.tags[0];
            const on = activeFeelings.includes(tag);
            return (
              <button
                key={f.label}
                type="button"
                className="chip"
                onClick={() => setActiveFeelings((prev) => toggleValue(prev, tag))}
                aria-pressed={on}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <div className="legend-row">
          <span className="legend-title">Tag</span>
          {FOOD_TAGS.slice(0, 12).map((tag) => (
            <button
              key={tag}
              type="button"
              className="chip"
              onClick={() => setActiveTags((prev) => toggleValue(prev, tag))}
              aria-pressed={activeTags.includes(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="legend-row">
          <span className="legend-title">Urutkan</span>
          {SORTS.map((s) => (
            <button
              key={s.key}
              type="button"
              className="chip"
              onClick={() => setSortKey(s.key)}
              aria-pressed={sortKey === s.key}
            >
              {s.label}
            </button>
          ))}
          <span className="legend-count" aria-live="polite">
            {results.length} kios
          </span>
        </div>
      </section>

      {results.length > 0 ? (
        <section className="floor" aria-label="Denah pasar">
          <div className="floor-grid">
            {results.map((place, i) => (
              <Fragment key={place.id}>
                <Stall place={place} index={i} voteCount={votes[place.id] ?? 0} feature={i === 0} span={i === results.length - 1 && lastSpan > 1 ? lastSpan : undefined} />
                {isPathAfter(i) && i < results.length - 1 && (
                  <div className="floor-path" aria-hidden="true">
                    <span>Jalur jalan kaki</span>
                    <span>Arah alur ke kanan</span>
                  </div>
                )}
              </Fragment>
            ))}
            <div className="floor-door">
              <span>Pintu masuk</span>
              <span>Jalan Raya Pasar</span>
            </div>
          </div>
        </section>
      ) : (
        <div className="empty">
          <p>Tidak ada kios yang cocok</p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setQuery("");
              setActiveFeelings([]);
              setActiveTags([]);
            }}
          >
            Reset semua filter
          </button>
        </div>
      )}
    </div>
  );
}
