"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

import { PriceTiers } from "@/components/price-tiers";
import { TAG_META } from "@/lib/catalog";
import { formatCount, formatDay, formatRating } from "@/lib/format";
import { hasPhoto, placeArea, stallTone } from "@/lib/stall";
import { useFoodStore } from "@/lib/store";

export default function PlaceDetailPage() {
  const params = useParams<{ id: string }>();
  const place = useFoodStore((state) => state.places.find((item) => item.id === params.id));
  const voteCount = useFoodStore((state) => state.votes[params.id] ?? 0);
  const vote = useFoodStore((state) => state.vote);
  const unvote = useFoodStore((state) => state.unvote);
  const removePlace = useFoodStore((state) => state.removePlace);
  const [hasVoted, setHasVoted] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const shareText = useMemo(() => {
    if (!place) return "";
    const tags = place.tags.map((tag) => `#${tag}`).join(" ");
    return `Aku nemu kios enak nih: ${place.name}\n${place.description}\nAlamat: ${place.address}\nJenis: ${tags}\nCek di Pasar.`;
  }, [place]);

  if (!place) {
    return (
      <div className="shell empty">
        <h1 className="display page-title">Kios belum ketemu</h1>
        <p className="lede">
          Mungkin sudah dihapus atau alamatnya salah ketik. Kembali ke denah dan cari lagi.
        </p>
        <Link href="/" className="btn btn-primary">
          Balik ke denah
        </Link>
      </div>
    );
  }

  const tone = stallTone(place.priceRange);
  const own = place.submittedBy === "Kamu";

  const toggleVote = () => {
    if (hasVoted) {
      unvote(place.id);
      setHasVoted(false);
      return;
    }
    vote(place.id);
    setHasVoted(true);
  };

  const handleShare = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `${shareText}\n${url}`.trim();
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <section className={`field-hero sign-${tone} place-hero`}>
        <div className="shell">
          <Link href="/" className="crumb">
            Balik ke denah
          </Link>
          <h1 className="display hero-title">{place.name}</h1>
          <p className="place-meta">
            {placeArea(place)}, oleh {place.submittedBy}, dipasang {formatDay(place.createdAt)}
          </p>
        </div>
      </section>

      <div className="shell split">
        <section aria-label="Kios">
          {hasPhoto(place.imageUrl) && <img src={place.imageUrl} alt={place.name} className="photo" />}
          <p className="lede">{place.description}</p>
          <dl className="facts">
            <div className="fact">
              <dt>Rating</dt>
              <dd>{formatRating(place.rating)}</dd>
            </div>
            <div className="fact">
              <dt>Suara</dt>
              <dd>{formatCount(voteCount)}</dd>
            </div>
            <div className="fact">
              <dt>Harga</dt>
              <dd>
                <PriceTiers range={place.priceRange} />
              </dd>
            </div>
          </dl>
          <div className="actions">
            <button
              type="button"
              onClick={toggleVote}
              aria-pressed={hasVoted}
              className={hasVoted ? "btn" : "btn btn-primary"}
            >
              {hasVoted ? "Batalkan suara" : "Beri suara"}
            </button>
            <button type="button" onClick={handleShare} className="btn">
              Bagikan ke WhatsApp
            </button>
          </div>
          <p className="hint" aria-live="polite">
            {hasVoted ? "Suaramu tercatat. Ketuk lagi untuk membatalkan." : "Satu ketukan, satu suara."}
          </p>
        </section>

        <aside className="side">
          <h2 className="side-title">Letak kios</h2>
          <svg className="plan-svg" viewBox="0 0 360 220" role="img" aria-label={`Denah sederhana letak ${place.name}`}>
            <rect className="p-paper" x="16" y="16" width="100" height="70" />
            <rect className={`p-${tone}`} x="130" y="16" width="100" height="70" />
            <rect className="p-paper" x="244" y="16" width="100" height="70" />
            <path className="p-dash" d="M16 120H344" />
            <path className="p-dash" d="M16 150H344" />
            <text x="124" y="140">
              Lorong
            </text>
            <rect className="p-stroke" x="120" y="168" width="120" height="40" />
            <text x="136" y="193">
              Pintu masuk
            </text>
            <text x="140" y="56" className={tone === "yellow" ? undefined : "p-on-dark"}>
              Kios ini
            </text>
          </svg>
          <p>{place.address}</p>
          <p className="hint">
            Koordinat kira-kira {place.lat.toFixed(4)}, {place.lng.toFixed(4)}. Cukup untuk lihat arah, bukan untuk
            navigasi.
          </p>

          <h2 className="side-title">Jenis makanan</h2>
          <p>{place.tags.map((tag) => TAG_META[tag as keyof typeof TAG_META]?.label ?? tag).join(", ")}</p>

          <Link href="/add" className="btn">
            Pasang kios lain
          </Link>

          {own ? (
            <div className="danger-zone">
              {confirmDelete ? (
                <>
                  <p>Hapus {place.name} dari denah? Ini tidak bisa dibatalkan.</p>
                  <div className="actions">
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => {
                        removePlace(place.id);
                      }}
                    >
                      Ya, hapus kios
                    </button>
                    <button type="button" className="btn" onClick={() => setConfirmDelete(false)}>
                      Batal
                    </button>
                  </div>
                </>
              ) : (
                <button type="button" className="btn btn-danger-quiet" onClick={() => setConfirmDelete(true)}>
                  Hapus kios ini
                </button>
              )}
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
