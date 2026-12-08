"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

import { PriceTiers } from "@/components/price-tiers";
import { TAG_META } from "@/lib/catalog";
import { hasPhoto, placeArea, stallTone } from "@/lib/stall";
import { useFoodStore } from "@/lib/store";

export default function PlaceDetailPage() {
  const params = useParams<{ id: string }>();
  const place = useFoodStore((state) => state.places.find((item) => item.id === params.id));
  const voteCount = useFoodStore((state) => state.votes[params.id] ?? 0);
  const vote = useFoodStore((state) => state.vote);
  const unvote = useFoodStore((state) => state.unvote);
  const [hasVoted, setHasVoted] = useState(false);

  const shareText = useMemo(() => {
    if (!place) return "";
    const tags = place.tags.map((tag) => `#${tag}`).join(" ");
    return `Aku nemu warung enak nih: ${place.name}\n${place.description}\nAlamat: ${place.address}\nTags: ${tags}\nCek di Warung Makan.`;
  }, [place]);

  if (!place) {
    return (
      <div className="empty">
        <h1 className="display page-title">Kios belum ketemu</h1>
        <p className="page-lede">
          Mungkin sudah pindah, belum disimpan, atau alamat detailnya salah ketik. Kembali ke denah dan cari lagi.
        </p>
        <Link href="/" className="btn btn-red">
          Balik ke peta
        </Link>
      </div>
    );
  }

  const tone = stallTone(place.id);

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
      <Link href="/" className="crumb">
        Balik ke peta
      </Link>

      <div className="split">
        <section className="panel" aria-label="Kios">
          {hasPhoto(place.imageUrl) && <img src={place.imageUrl} alt={place.name} className="photo" />}
          <div className={`sign facade sign-${tone}`}>
            <h1 className="sign-name">{place.name}</h1>
            <div className="sign-meta">
              <span>{placeArea(place)}</span>
              <span>Oleh {place.submittedBy}</span>
            </div>
          </div>
          <div className="panel-body">
            <p className="page-lede" style={{ marginTop: 0 }}>
              {place.description}
            </p>
          </div>
          <div className="facts">
            <div className="fact">
              <div className="fact-k">Rating</div>
              <div className="fact-v">{place.rating.toFixed(1)} / 5</div>
            </div>
            <div className="fact">
              <div className="fact-k">Vote komunitas</div>
              <div className="fact-v">{voteCount}</div>
            </div>
            <div className="fact">
              <div className="fact-k">Kisaran harga</div>
              <div className="fact-v">
                <PriceTiers range={place.priceRange} />
              </div>
            </div>
          </div>
        </section>

        <aside className="form">
          <div className="panel">
            <div className="panel-head">Denah kios</div>
            <div className="panel-body">
              <svg
                className="plan-svg"
                viewBox="0 0 360 220"
                role="img"
                aria-label={`Denah sederhana letak ${place.name}`}
              >
                <rect className="p-paper" x="16" y="16" width="100" height="70" />
                <rect className={`p-${tone}`} x="130" y="16" width="100" height="70" />
                <rect className="p-paper" x="244" y="16" width="100" height="70" />
                <path className="p-dash" d="M16 120H344" />
                <path className="p-dash" d="M16 150H344" />
                <text x="124" y="140">
                  Jalur jalan kaki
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
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">Tag di kios ini</div>
            <div className="panel-body">
              <p>{place.tags.map((tag) => TAG_META[tag as keyof typeof TAG_META]?.label ?? tag).join(", ")}</p>
              <div className="actions">
                <button type="button" onClick={toggleVote} aria-pressed={hasVoted} className={hasVoted ? "btn btn-red" : "btn"}>
                  {hasVoted ? "Batal vote" : "Vote kios ini"}
                </button>
                <button type="button" onClick={handleShare} className="btn">
                  Bagikan ke WhatsApp
                </button>
              </div>
            </div>
          </div>

          <Link href="/add" className="btn">
            Punya kios lain? Tambahkan
          </Link>
        </aside>
      </div>
    </div>
  );
}
