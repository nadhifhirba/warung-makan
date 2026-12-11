"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

import { MarketPlan } from "@/components/market-plan";
import { PriceTiers } from "@/components/price-tiers";
import { TAG_META } from "@/lib/catalog";
import { formatCount, formatDate, formatRating } from "@/lib/format";
import { PRICE_TIERS, hasPhoto, placeArea, placeZone, priceTier, stallCodes, zoneInfo, zoneMembers } from "@/lib/stall";
import { useFoodStore } from "@/lib/store";

export default function PlaceDetailPage() {
  const params = useParams<{ id: string }>();
  const places = useFoodStore((state) => state.places);
  const place = places.find((item) => item.id === params.id);
  const voteCount = useFoodStore((state) => state.votes[params.id] ?? 0);
  const vote = useFoodStore((state) => state.vote);
  const unvote = useFoodStore((state) => state.unvote);
  const removePlace = useFoodStore((state) => state.removePlace);
  const [hasVoted, setHasVoted] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const codes = useMemo(() => stallCodes(places), [places]);

  const shareText = useMemo(() => {
    if (!place) return "";
    const tags = place.tags.map((tag) => `#${tag}`).join(" ");
    return `Aku nemu kios enak nih: ${place.name}\n${place.description}\nAlamat: ${place.address}\nJenis: ${tags}\nCek di Pasar.`;
  }, [place]);

  if (!place) {
    return (
      <div className="shell empty">
        <h1 className="display page-title">Kios belum ketemu</h1>
        <p className="lede">Mungkin sudah dihapus atau alamatnya salah ketik. Kembali ke denah dan cari lagi.</p>
        <Link href="/" className="btn btn-primary">
          Balik ke denah
        </Link>
      </div>
    );
  }

  const zone = zoneInfo(placeZone(place));
  const members = zoneMembers(places, zone.id);
  const at = members.findIndex((m) => m.id === place.id);
  const before = at > 0 ? members[at - 1] : null;
  const after = at < members.length - 1 ? members[at + 1] : null;
  const own = place.submittedBy === "Kamu";
  const tier = PRICE_TIERS[priceTier(place.priceRange) - 1];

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
      <section className="field-hero place-hero">
        <div className="shell">
          <Link href="/" className="crumb">
            Balik ke denah
          </Link>
          <h1 className="display hero-title">{place.name}</h1>
          <p className="place-meta">
            Kios {codes[place.id]}, {placeArea(place)}. Terdaftar {formatDate(place.createdAt)}
            {own ? ", oleh kamu" : ""}.
          </p>
        </div>
      </section>

      <div className="shell split">
        <section aria-label="Kios">
          {hasPhoto(place.imageUrl) && <img src={place.imageUrl} alt={place.name} className="photo" />}
          <p className="lede">{place.description}</p>
          <ul className="tags" aria-label="Jenis makanan">
            {place.tags.map((tag) => (
              <li className="tag" key={tag}>{TAG_META[tag as keyof typeof TAG_META]?.label ?? tag}</li>
            ))}
          </ul>
          <dl className="facts">
            <div className="fact">
              <dt>Rating</dt>
              <dd>{formatRating(place.rating)}</dd>
            </div>
            <div className="fact">
              <dt>Ulasan</dt>
              <dd>{formatCount(voteCount)}</dd>
            </div>
            <div className="fact">
              <dt>Harga per orang</dt>
              <dd>
                <PriceTiers range={place.priceRange} />
              </dd>
            </div>
          </dl>
          <p className="hint">
            {tier.label}: {tier.note}.
          </p>
          <div className="actions">
            <button
              type="button"
              onClick={toggleVote}
              aria-pressed={hasVoted}
              className={hasVoted ? "btn" : "btn btn-primary"}
            >
              {hasVoted ? "Batalkan ulasan" : "Tambah ulasan"}
            </button>
            <button type="button" onClick={handleShare} className="btn">
              Bagikan ke WhatsApp
            </button>
          </div>
          <p className="hint" aria-live="polite">
            {hasVoted ? "Ulasanmu tercatat. Ketuk lagi untuk membatalkan." : "Satu ketukan, satu ulasan."}
          </p>
        </section>

        <aside className="side">
          <h2 className="side-title">Letak kios</h2>
          <div className="plan-light">
            <MarketPlan places={places} currentId={place.id} label={`Denah pasar, kios ${codes[place.id]} ${place.name} ditandai`} />
          </div>
          <p>
            Blok {zone.label}, {codes[place.id]}, kios ke-{at + 1} dari {members.length}.
          </p>
          <dl className="neighbours">
            <div>
              <dt>Kios sebelumnya</dt>
              <dd>
                {before ? (
                  <Link href={`/place/${before.id}`}>
                    {codes[before.id]} {before.name}
                  </Link>
                ) : (
                  "Ujung blok"
                )}
              </dd>
            </div>
            <div>
              <dt>Kios berikutnya</dt>
              <dd>
                {after ? (
                  <Link href={`/place/${after.id}`}>
                    {codes[after.id]} {after.name}
                  </Link>
                ) : (
                  "Ujung blok"
                )}
              </dd>
            </div>
          </dl>

          <h2 className="side-title">Alamat</h2>
          <p>{place.address}</p>

          <Link href="/add" className="btn">
            Daftarkan kios lain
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
