"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";

import { MarketPlan } from "@/components/market-plan";
import { PriceTiers } from "@/components/price-tiers";
import { TAG_META } from "@/lib/catalog";
import { DETAILS, formatRupiah, openState } from "@/lib/details";
import { formatCount, formatDate, formatRating } from "@/lib/format";
import { PRICE_TIERS, hasPhoto, placeArea, placeZone, priceTier, stallCodes, zoneInfo, zoneMembers } from "@/lib/stall";
import { useFoodStore } from "@/lib/store";

const REVIEW_MAX = 280;

export default function PlaceDetailPage() {
  const params = useParams<{ id: string }>();
  const places = useFoodStore((state) => state.places);
  const place = places.find((item) => item.id === params.id);
  const voteCount = useFoodStore((state) => state.votes[params.id] ?? 0);
  const reviews = useFoodStore((state) => state.reviews[params.id]);
  const addReview = useFoodStore((state) => state.addReview);
  const removePlace = useFoodStore((state) => state.removePlace);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [writing, setWriting] = useState(false);
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [tried, setTried] = useState(false);
  const [thanks, setThanks] = useState("");
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
  }, []);

  useEffect(() => {
    if (place) document.title = `${place.name} · Pasar`;
  }, [place]);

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

  const detail = DETAILS[place.id];
  const written = reviews ?? [];
  const reviewErrors = {
    stars: stars === 0 ? "Pilih bintang 1 sampai 5." : "",
    text:
      text.trim().length > REVIEW_MAX
        ? `Ulasan maksimal ${REVIEW_MAX} huruf, sekarang ${text.trim().length}.`
        : text.trim().length > 0 && text.trim().length < 10
          ? "Tulis minimal 10 huruf, atau kosongkan."
          : "",
    author: author.trim().length > 30 ? "Nama maksimal 30 huruf." : "",
  };
  const reviewValid = !reviewErrors.stars && !reviewErrors.text && !reviewErrors.author;

  const submitReview = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    if (!reviewValid) return;
    addReview(place.id, { name: author, rating: stars, text });
    setThanks(`Terima kasih. Ulasan ${stars} bintang tercatat, rating kios ikut dihitung ulang.`);
    setWriting(false);
    setStars(0);
    setText("");
    setTried(false);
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
                <PriceTiers range={place.priceRange} showLabel={false} />
              </dd>
            </div>
          </dl>
          <p className="hint">
            {tier.label}: {tier.note}.
          </p>
          <div className="place-block">
            <h2 className="side-title">Jam buka</h2>
            {detail ? (
              <p>
                <b>
                  {detail.hours.open} sampai {detail.hours.close} WIB
                </b>
                {now !== null ? <span className="open-state">. {openState(detail.hours, now)}.</span> : "."}
                {detail.hours.note ? <span className="hint-inline"> {detail.hours.note}.</span> : null}
              </p>
            ) : (
              <p className="hint">Jam buka belum diisi pemilik kios.</p>
            )}
          </div>

          <div className="place-block">
            <h2 className="side-title">Menu</h2>
            {detail ? (
              <ul className="menu">
                {detail.menu.map((item) => (
                  <li key={item.name} className="menu-item">
                    <span>{item.name}</span>
                    <span className="menu-dots" aria-hidden="true" />
                    <b className="karton menu-price">{formatRupiah(item.price)}</b>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="hint">Menu belum diisi pemilik kios.</p>
            )}
          </div>

          {writing ? (
            <form className="review-form" onSubmit={submitReview} noValidate>
              <fieldset className="stars">
                <legend className="label">Bintang untuk {place.name}</legend>
                <div className="stars-row">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <label key={n} className="star">
                      <input
                        type="radio"
                        name="stars"
                        value={n}
                        checked={stars === n}
                        onChange={() => setStars(n)}
                      />
                      <span>{n}</span>
                      {n === 1 || n === 5 ? <small className="star-word">{n === 1 ? "kurang" : "juara"}</small> : null}
                    </label>
                  ))}
                  {stars > 0 ? (
                    <span className="stars-said" aria-live="polite">
                      {stars} dari 5
                    </span>
                  ) : null}
                </div>
                <p className="hint stars-scale">Nilai dihitung dari 5. Makin besar angkanya, makin enak menurutmu.</p>
                {tried && reviewErrors.stars ? <p className="err">{reviewErrors.stars}</p> : null}
              </fieldset>
              <label className="label" htmlFor="r-text">
                Komentar singkat, boleh kosong
              </label>
              <textarea
                id="r-text"
                className="field"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Misalnya: kuahnya gurih, antre sepuluh menit"
                aria-invalid={reviewErrors.text ? true : undefined}
              />
              <p className={reviewErrors.text ? "err" : "hint"}>
                {reviewErrors.text || `${text.trim().length} dari ${REVIEW_MAX} huruf.`}
              </p>
              <label className="label" htmlFor="r-name">
                Nama, boleh kosong
              </label>
              <input
                id="r-name"
                className="field"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Pembeli"
                aria-invalid={reviewErrors.author ? true : undefined}
              />
              {reviewErrors.author ? <p className="err">{reviewErrors.author}</p> : null}
              <div className="actions">
                <button type="submit" className="btn btn-primary">
                  Kirim ulasan
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setWriting(false);
                    setTried(false);
                  }}
                >
                  Batal
                </button>
              </div>
            </form>
          ) : null}

          <div className="actions">
            {!writing ? (
              <button
                type="button"
                onClick={() => {
                  setWriting(true);
                  setThanks("");
                }}
                className="btn btn-primary"
              >
                Tulis ulasan
              </button>
            ) : null}
            <button type="button" onClick={handleShare} className="btn">
              Bagikan ke WhatsApp
            </button>
          </div>
          {thanks ? (
            <p className="hint" role="status">
              {thanks}
            </p>
          ) : null}


          <div className="place-block">
            <h2 className="side-title">Ulasan tertulis</h2>
            <p className="hint">
              {formatCount(written.length)} ulasan dengan komentar dari {formatCount(voteCount)} ulasan.
            </p>
            {written.length > 0 ? (
              <ul className="reviews">
                {written.map((r) => (
                  <li key={r.id} className="review">
                    <p className="review-head">
                      <b>{r.name}</b>
                      <span className="review-stars">{r.rating} dari 5</span>
                      <span className="review-date">{formatDate(r.createdAt)}</span>
                    </p>
                    {r.text ? <p>{r.text}</p> : <p className="hint">Tanpa komentar.</p>}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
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
