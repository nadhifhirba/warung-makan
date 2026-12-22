"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";

import { ArrowIcon, ChevronIcon, FilterIcon } from "@/components/icons";
import { MarketPlan } from "@/components/market-plan";
import { HAND, PriceTiers } from "@/components/price-tiers";
import { JENIS_TAGS, MOODS, TAG_META, normalizeText } from "@/lib/catalog";
import { formatCount, formatDate, formatRating } from "@/lib/format";
import { PRICE_TIERS, placeArea, placeZone, planOrder, stallCodes } from "@/lib/stall";
import { useFoodStore } from "@/lib/store";
import type { Place } from "@/lib/store";

const SORTS = [
  { id: "denah", label: "Denah" },
  { id: "rating", label: "Rating" },
  { id: "newest", label: "Terbaru" },
  { id: "votes", label: "Ulasan" },
] as const;

type SortKey = (typeof SORTS)[number]["id"];

const MAX_QUERY = 40;

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function Row({ place, code, votes, showDate }: { place: Place; code: string; votes: number; showDate: boolean }) {
  const kinds = (place.tags ?? [])
    .slice(0, 2)
    .map((t) => TAG_META[t as keyof typeof TAG_META]?.label ?? t)
    .join(", ");
  return (
    <li className="row-item">
      <Link href={`/place/${place.id}`} className="row">
        <span className="karton code-plate">{code}</span>
        <span className="row-name">
          <span className="row-title display">{place.name}</span>
          <span className="row-sub">
            {placeArea(place)}. {kinds}.
            {showDate ? <span className="row-date"> Masuk denah {formatDate(place.createdAt)}.</span> : null}
          </span>
        </span>
        <span className="fig">
          <b>{formatRating(place.rating)}</b>
          <span className="fig-k">rating</span>
        </span>
        <span className="fig">
          <b>{formatCount(votes)}</b>
          <span className="fig-k">ulasan</span>
        </span>
        <span className="fig fig-price">
          <PriceTiers range={place.priceRange} showLabel={false} />
          <span className="sr-only">harga per orang</span>
        </span>
        <span className="row-go">
          <ArrowIcon />
          <span className="sr-only">Lihat kios</span>
        </span>
      </Link>
    </li>
  );
}

export default function HomePage() {
  const places = useFoodStore((state) => state.places);
  const votes = useFoodStore((state) => state.votes);
  const [query, setQuery] = useState("");
  const [activeMoods, setActiveMoods] = useState<string[]>([]);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("denah");
  const [panelOpen, setPanelOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const tooLong = query.trim().length > MAX_QUERY;
  const codes = useMemo(() => stallCodes(places), [places]);
  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of places) for (const t of new Set(p.tags ?? [])) counts.set(t, (counts.get(t) ?? 0) + 1);
    return counts;
  }, [places]);
  const countOf = (tag: string) => tagCounts.get(tag) ?? 0;
  const jenisByCount = useMemo(
    () => [...JENIS_TAGS].sort((a, b) => (tagCounts.get(b) ?? 0) - (tagCounts.get(a) ?? 0)),
    [tagCounts],
  );

  const results = useMemo(() => {
    let filtered = places;

    if (query.trim() && !tooLong) {
      const q = normalizeText(query);
      filtered = filtered.filter(
        (p) => normalizeText(p.name).includes(q) || p.tags?.some((t) => normalizeText(t).includes(q)),
      );
    }
    if (activeMoods.length > 0) {
      filtered = filtered.filter((p) => activeMoods.some((tag) => p.tags.includes(tag)));
    }
    if (activeTags.length > 0) {
      filtered = filtered.filter((p) => activeTags.every((t) => p.tags?.includes(t)));
    }

    const sorted = [...filtered];
    if (sortKey === "denah") {
      const order = planOrder(sorted).map((p) => p.id);
      sorted.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    }
    if (sortKey === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortKey === "newest") sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (sortKey === "votes") sorted.sort((a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0));

    return sorted;
  }, [places, votes, query, tooLong, activeMoods, activeTags, sortKey]);

  const visibleIds = useMemo(() => new Set(results.map((p) => p.id)), [results]);
  const filtering = query.trim() !== "" || activeMoods.length > 0 || activeTags.length > 0;

  const hasQuery = query.trim() !== "";
  const hasChips = activeMoods.length > 0 || activeTags.length > 0;
  const shownQuery = query.trim().slice(0, MAX_QUERY);
  const emptyCopy = tooLong
    ? "Pencarian terlalu panjang."
    : hasQuery && hasChips
      ? `“${shownQuery}” tidak ada di mood atau jenis yang dipilih. Hapus salah satu penyaring atau ganti kata.`
      : hasQuery
        ? `Tidak ada kios atau jenis makanan bernama “${shownQuery}”. Coba kata lain, misalnya soto, sate, atau kopi.`
        : hasChips
          ? "Tidak ada kios dengan semua mood dan jenis yang dipilih. Coba kurangi pilihan."
          : "Belum ada kios di denah.";

  const clearFilters = () => {
    setQuery("");
    setActiveMoods([]);
    setActiveTags([]);
  };

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const plan = <MarketPlan places={places} visibleIds={filtering ? visibleIds : undefined} label="Denah pasar: kios dikelompokkan per wilayah Jakarta" />;

  return (
    <div>
      <section className="field-hero" aria-labelledby="home-title">
        <div className="shell hero-grid">
          <div className="hero-main">
            <h1 id="home-title" className="display hero-title">
              <span className="hand-red">Lapar?</span>
              <br />
              Keliling pasar dulu.
            </h1>
            <form className="search" role="search" onSubmit={onSearch}>
              <label htmlFor="place-search" className="label label-on-dark">
                Cari kios atau jenis makanan
              </label>
              <div className="search-row">
                <input
                  id="place-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Soto, mie ayam, kopi"
                  className="field field-big"
                  aria-invalid={tooLong ? true : undefined}
                  aria-describedby={tooLong ? "search-err" : undefined}
                />
                <button type="submit" className="btn btn-primary btn-big">
                  Cari
                </button>
              </div>
              {tooLong ? (
                <p id="search-err" className="err err-on-dark">
                  Maksimal {MAX_QUERY} huruf. Pencarian belum dipakai.
                </p>
              ) : null}
            </form>
          </div>
          <div className="hero-plan">
            {plan}
            <p className="price-key price-key-hero">
              {PRICE_TIERS.map((t, i) => (
                <span key={t.label}>
                  <b>{t.label}</b>&nbsp;{HAND[i].replace(/ /g, "\u00a0")}
                  {i < PRICE_TIERS.length - 1 ? ", " : "."}
                </span>
              ))}
              {" "}Harga per orang.
            </p>
            <p className="hero-size">
              {formatCount(places.length)} kios di {new Set(places.map((p) => placeZone(p))).size} wilayah
            </p>
          </div>
        </div>
      </section>

      <section className="shell filters" aria-label="Penyaring kios">
        <button
          type="button"
          className="btn filter-toggle"
          aria-expanded={panelOpen}
          aria-controls="filter-panel"
          onClick={() => setPanelOpen((v) => !v)}
        >
          <FilterIcon />
          <span className="filter-toggle-text">
            {panelOpen ? "Tutup penyaring" : "Saring mood dan jenis"}
            {activeMoods.length + activeTags.length > 0 ? ` (${activeMoods.length + activeTags.length} dipilih)` : ""}
          </span>
          <ChevronIcon up={panelOpen} />
        </button>
        <div id="filter-panel" className={panelOpen ? "filter-panel is-open" : "filter-panel"}>
        <div className="filter-row">
          <h2 className="filter-title">Lagi pengen</h2>
          <div className="chips">
            {MOODS.map((m) => (
              <button
                key={m.tag}
                type="button"
                className="chip"
                onClick={() => setActiveMoods((prev) => toggleValue(prev, m.tag))}
                aria-pressed={activeMoods.includes(m.tag)}
              >
                {m.label}
                <span className="chip-count"> ({countOf(m.tag)})</span>
              </button>
            ))}
          </div>
        </div>
        <div className="filter-row">
          <h2 className="filter-title">Jenis</h2>
          <div className="chips chips-even" style={{ "--cols": Math.ceil(jenisByCount.length / 2) } as CSSProperties}>
            {jenisByCount.map((tag) => (
              <button
                key={tag}
                type="button"
                className="chip"
                onClick={() => setActiveTags((prev) => toggleValue(prev, tag))}
                aria-pressed={activeTags.includes(tag)}
              >
                {TAG_META[tag].label}
                <span className="chip-count"> ({countOf(tag)})</span>
              </button>
            ))}
          </div>
        </div>
        {hasChips ? (
          <div className="filter-live">
            <button
              type="button"
              className="btn filter-live-go"
              onClick={() => listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              Lihat daftar
              <ChevronIcon />
            </button>
          </div>
        ) : null}
        </div>
      </section>

      <div className="shell" ref={listRef}>
      <div className="list-head">
        <div className="list-title">
          <h2 className="display list-count" aria-live="polite">
            {formatCount(results.length)}&nbsp;kios
          </h2>
          {filtering && results.length > 0 ? (
            <button type="button" className="btn btn-clear" onClick={clearFilters}>
              Hapus filter
            </button>
          ) : null}
        </div>
        <div className="sorts" role="group" aria-label="Urutkan daftar">
          <span className="sorts-k">Urutkan</span>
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
      </div>
      </div>

      {results.length > 0 ? (
        <section className="shell" aria-label="Daftar kios">
          <div className="colhead" aria-hidden="true">
            <span />
            <span>Kios</span>
            <span>Rating</span>
            <span>Ulasan</span>
            <span>Harga per orang</span>
            <span />
          </div>
          <ol className="rows">
            {results.map((place) => (
              <Row key={place.id} place={place} code={codes[place.id]} votes={votes[place.id] ?? 0} showDate={sortKey === "newest"} />
            ))}
          </ol>
          <p className="price-key price-key-list">
            {PRICE_TIERS.map((t, i) => (
              <span key={t.label}>
                <b>{t.label}</b>&nbsp;{HAND[i].replace(/ /g, "\u00a0")}
                {i < PRICE_TIERS.length - 1 ? ", " : "."}
              </span>
            ))}
            {" "}Harga per orang.
          </p>
        </section>
      ) : (
        <section className="shell empty">
          <p className="empty-title">Tidak ada kios yang cocok</p>
          <p>{emptyCopy}</p>
          {filtering ? (
            <button type="button" className="btn" onClick={clearFilters}>
              {hasQuery && !hasChips ? "Hapus pencarian" : "Hapus filter"}
            </button>
          ) : null}
        </section>
      )}

    </div>
  );
}
