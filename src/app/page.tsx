"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { PriceTiers } from "@/components/price-tiers";
import { FEELING_PRESETS, FOOD_TAGS, TAG_META, normalizeText, tagMatches } from "@/lib/catalog";
import { TODAY_SHORT, WEEK_LABEL, formatCount, formatDay, formatRating } from "@/lib/format";
import { placeArea, stallCode, stallTone } from "@/lib/stall";
import type { Place } from "@/lib/store";
import { useFoodStore } from "@/lib/store";

const SORTS = [
  { id: "rating", label: "Rating" },
  { id: "newest", label: "Terbaru" },
  { id: "votes", label: "Suara" },
] as const;

type SortKey = (typeof SORTS)[number]["id"];

const MAX_QUERY = 40;

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function Row({ place, index, votes }: { place: Place; index: number; votes: number }) {
  return (
    <li className="row-item" style={{ "--i": index } as React.CSSProperties}>
      <Link href={`/place/${place.id}`} className="row">
        <span className={`sign-tag sign-${stallTone(place.priceRange)}`} aria-hidden="true">
          {stallCode(index)}
        </span>
        <span className="row-name">
          <span className="row-title display">{place.name}</span>
          <span className="row-sub">
            {placeArea(place)}, dipasang {formatDay(place.createdAt)}
          </span>
        </span>
        <span className="row-figs">
          <span className="fig">
            <b>{formatRating(place.rating)}</b>
            <span className="fig-k">rating</span>
          </span>
          <span className="fig">
            <b>{formatCount(votes)}</b>
            <span className="fig-k">suara</span>
          </span>
          <span className="fig fig-price">
            <PriceTiers range={place.priceRange} />
            <span className="fig-k">harga</span>
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function HomePage() {
  const places = useFoodStore((state) => state.places);
  const votes = useFoodStore((state) => state.votes);
  const [query, setQuery] = useState("");
  const [activeFeelings, setActiveFeelings] = useState<string[]>([]);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("rating");

  const tooLong = query.trim().length > MAX_QUERY;

  const results = useMemo(() => {
    let filtered = places;

    if (query.trim() && !tooLong) {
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
  }, [places, votes, query, tooLong, activeFeelings, activeTags, sortKey]);

  const totalVotes = places.reduce((sum, p) => sum + (votes[p.id] ?? 0), 0);
  const tierCount = (tone: string) => places.filter((p) => stallTone(p.priceRange) === tone).length;
  const filtering = query.trim() !== "" || activeFeelings.length > 0 || activeTags.length > 0;

  return (
    <div>
      <section className="field-hero" aria-labelledby="home-title">
        <div className="shell hero-grid">
          <h1 id="home-title" className="display hero-title">
            Lapar?
            <br />
            Keliling pasar dulu.
          </h1>
          <div className="hero-side">
            <p className="hero-date">
              Kamis, {TODAY_SHORT}, {WEEK_LABEL}
            </p>
            <p className="hero-lede">
              {formatCount(places.length)}&nbsp;kios dan {formatCount(totalVotes)}&nbsp;suara pembeli.
            </p>
            <div className="searchbar">
              <label htmlFor="place-search" className="label label-on-dark">
                Cari kios atau jenis makanan
              </label>
              <input
                id="place-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: soto, mie ayam, kopi"
                className="field"
                aria-invalid={tooLong ? true : undefined}
                aria-describedby={tooLong ? "search-err" : undefined}
              />
              {tooLong ? (
                <p id="search-err" className="err err-on-dark">
                  Maksimal {MAX_QUERY} huruf. Pencarian belum dipakai.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <figure className="photo-band">
        <img
          src="/stall.webp"
          alt="Meja kios pasar pagi: semangkuk soto, dua gelas teh panas dan tempe goreng"
          width={1400}
          height={788}
          fetchPriority="high"
        />
        <figcaption className="shell">Meja kios sebelum jam sibuk, Pasar Jakarta, 06.00</figcaption>
      </figure>

      <section className="shell filters" aria-label="Penyaring denah">
        <ul className="key" aria-label="Arti warna papan">
          <li>
            <i className="swatch sign-green" aria-hidden="true" />
            Papan hijau, murah ({tierCount("green")}&nbsp;kios)
          </li>
          <li>
            <i className="swatch sign-yellow" aria-hidden="true" />
            Kuning, sedang ({tierCount("yellow")}&nbsp;kios)
          </li>
          <li>
            <i className="swatch sign-red" aria-hidden="true" />
            Merah, mahal ({tierCount("red")}&nbsp;kios)
          </li>
        </ul>

        <div className="filter-row">
          <h2 className="filter-title">Mood</h2>
          <div className="chips">
            {FEELING_PRESETS.map((f) => {
              const tag = f.tags[0];
              return (
                <button
                  key={f.label}
                  type="button"
                  className="chip"
                  onClick={() => setActiveFeelings((prev) => toggleValue(prev, tag))}
                  aria-pressed={activeFeelings.includes(tag)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="filter-row">
          <h2 className="filter-title">Jenis</h2>
          <div className="chips">
            {FOOD_TAGS.slice(0, 12).map((tag) => (
              <button
                key={tag}
                type="button"
                className="chip"
                onClick={() => setActiveTags((prev) => toggleValue(prev, tag))}
                aria-pressed={activeTags.includes(tag)}
              >
                {TAG_META[tag].label}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-row">
          <h2 className="filter-title">Urutkan</h2>
          <div className="chips">
            {SORTS.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                onClick={() => setSortKey(s.id)}
                aria-pressed={sortKey === s.id}
              >
                {s.label}
              </button>
            ))}
          </div>
          <p className="count" aria-live="polite">
            {formatCount(results.length)}&nbsp;kios
          </p>
        </div>
      </section>

      {results.length > 0 ? (
        <section className="shell" aria-label="Daftar kios">
          <ol className="rows">
            {results.map((place, i) => (
              <Row key={place.id} place={place} index={i} votes={votes[place.id] ?? 0} />
            ))}
          </ol>
          <p className="door">
            <span>Pintu masuk</span>
            <span>Jl. Raya Pasar, buka 06.00 sampai 23.00</span>
          </p>
        </section>
      ) : (
        <section className="shell empty">
          <p className="empty-title">Tidak ada kios yang cocok</p>
          <p>
            {tooLong
              ? "Pencarian terlalu panjang."
              : filtering
                ? "Coba kurangi mood atau jenis yang dipilih."
                : "Belum ada kios di denah."}
          </p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setQuery("");
              setActiveFeelings([]);
              setActiveTags([]);
            }}
          >
            Reset semua penyaring
          </button>
        </section>
      )}
    </div>
  );
}
