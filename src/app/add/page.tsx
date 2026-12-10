"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import { FOOD_TAGS, TAG_META, formatPriceRange } from "@/lib/catalog";
import { stallTone } from "@/lib/stall";
import { useFoodStore } from "@/lib/store";

const initialForm = {
  name: "",
  description: "",
  address: "",
  imageUrl: "",
  priceRange: 2,
};

type Form = typeof initialForm;

const LIMITS = { name: 60, description: 400, address: 140 };

function validateForm(form: Form, tags: string[]): Record<string, string> {
  const e: Record<string, string> = {};
  const name = form.name.trim();
  const desc = form.description.trim();
  const addr = form.address.trim();
  const img = form.imageUrl.trim();
  if (name.length === 0) e.name = "Nama kios wajib diisi.";
  else if (name.length < 3) e.name = "Nama kios minimal 3 huruf.";
  else if (name.length > LIMITS.name) e.name = `Nama kios maksimal ${LIMITS.name} huruf.`;
  if (desc.length === 0) e.description = "Deskripsi wajib diisi.";
  else if (desc.length < 20) e.description = `Deskripsi minimal 20 huruf, baru ${desc.length}.`;
  else if (desc.length > LIMITS.description) e.description = `Deskripsi maksimal ${LIMITS.description} huruf.`;
  if (addr.length === 0) e.address = "Alamat wajib diisi.";
  else if (addr.length < 8) e.address = "Alamat terlalu singkat, minimal 8 huruf.";
  else if (addr.length > LIMITS.address) e.address = `Alamat maksimal ${LIMITS.address} huruf.`;
  if (tags.length === 0) e.tags = "Pilih minimal satu jenis.";
  if (img && !/^https?:\/\/\S+\.\S+/i.test(img) && !img.startsWith("data:image/")) {
    e.imageUrl = "Format salah. Awali dengan https:// atau kosongkan.";
  }
  return e;
}

export default function AddPlacePage() {
  const addPlace = useFoodStore((state) => state.addPlace);
  const [form, setForm] = useState(initialForm);
  const [selectedTags, setSelectedTags] = useState<string[]>(["nasi"]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [added, setAdded] = useState<{ id: string; name: string } | null>(null);

  const errors = validateForm(form, selectedTags);
  const valid = Object.keys(errors).length === 0;
  const firstError = Object.values(errors)[0];

  const update = (key: keyof Form, value: string | number) => {
    setAdded(null);
    setForm((current) => ({ ...current, [key]: value }));
  };
  const touch = (key: string) => setTouched((t) => ({ ...t, [key]: true }));
  const show = (key: string) => (touched[key] ? errors[key] : undefined);

  const toggleTag = (tag: string) => {
    setAdded(null);
    touch("tags");
    setSelectedTags((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!valid) {
      setTouched({ name: true, description: true, address: true, tags: true, imageUrl: true });
      return;
    }
    const place = addPlace({
      name: form.name.trim(),
      description: form.description.trim(),
      tags: selectedTags,
      address: form.address.trim(),
      lat: -6.2,
      lng: 106.8167,
      priceRange: form.priceRange as 1 | 2 | 3 | 4,
      rating: 4,
      imageUrl: form.imageUrl.trim(),
      submittedBy: "Kamu",
    });
    setAdded({ id: place.id, name: place.name });
    setForm(initialForm);
    setSelectedTags(["nasi"]);
    setTouched({});
  };

  const previewName = form.name.trim() || "Nama kios";

  return (
    <div>
      <section className="field-hero">
        <div className="shell">
          <h1 className="display hero-title">Pasang kios baru.</h1>
        </div>
      </section>

      <div className="shell split">
        <form onSubmit={handleSubmit} className="form" noValidate>
          {added ? (
            <p className="notice" role="status">
              {added.name} sudah ada di denah.{" "}
              <Link href={`/place/${added.id}`} className="link">
                Lihat kios
              </Link>
            </p>
          ) : null}

          <div>
            <label className="label" htmlFor="f-name">
              Nama kios
            </label>
            <input
              id="f-name"
              className="field"
              value={form.name}
              placeholder="Contoh: Soto Betawi Pak Haji"
              onChange={(event) => update("name", event.target.value)}
              onBlur={() => touch("name")}
              aria-invalid={show("name") ? true : undefined}
              aria-describedby={show("name") ? "e-name" : undefined}
            />
            {show("name") ? (
              <p id="e-name" className="err">
                {show("name")}
              </p>
            ) : null}
          </div>
          <div>
            <label className="label" htmlFor="f-address">
              Alamat
            </label>
            <input
              id="f-address"
              className="field"
              value={form.address}
              placeholder="Jl. Kendal No.1, Menteng, Jakarta Pusat"
              onChange={(event) => update("address", event.target.value)}
              onBlur={() => touch("address")}
              aria-invalid={show("address") ? true : undefined}
              aria-describedby={show("address") ? "e-address" : undefined}
            />
            {show("address") ? (
              <p id="e-address" className="err">
                {show("address")}
              </p>
            ) : null}
          </div>

          <div>
            <label className="label" htmlFor="f-desc">
              Deskripsi singkat
            </label>
            <textarea
              id="f-desc"
              className="field"
              value={form.description}
              placeholder="Apa yang dijual, apa yang bikin kios ini layak didatangi."
              onChange={(event) => update("description", event.target.value)}
              onBlur={() => touch("description")}
              rows={4}
              aria-invalid={show("description") ? true : undefined}
              aria-describedby={show("description") ? "e-desc" : undefined}
            />
            {show("description") ? (
              <p id="e-desc" className="err">
                {show("description")}
              </p>
            ) : (
              <p className="hint">
                {form.description.trim().length} dari {LIMITS.description} huruf.
              </p>
            )}
          </div>

          <fieldset className="plain">
            <legend className="label">Jenis makanan</legend>
            <div className="chips">
              {FOOD_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="chip"
                  aria-pressed={selectedTags.includes(tag)}
                  onClick={() => toggleTag(tag)}
                >
                  {TAG_META[tag].label}
                </button>
              ))}
            </div>
            {show("tags") ? <p className="err">{show("tags")}</p> : null}
          </fieldset>

          <div>
            <label className="label" htmlFor="f-img">
              URL gambar (boleh kosong)
            </label>
            <input
              id="f-img"
              className="field"
              value={form.imageUrl}
              placeholder="https://"
              onChange={(event) => update("imageUrl", event.target.value)}
              onBlur={() => touch("imageUrl")}
              aria-invalid={show("imageUrl") ? true : undefined}
              aria-describedby="e-img"
            />
            {show("imageUrl") ? (
              <p id="e-img" className="err">
                {show("imageUrl")}
              </p>
            ) : (
              <p id="e-img" className="hint">
                Kalau kosong, kios tampil dengan papan warna harga.
              </p>
            )}
          </div>

          <div>
            <label className="label" htmlFor="f-price">
              Harga: {formatPriceRange(form.priceRange)}
            </label>
            <input
              id="f-price"
              type="range"
              min={1}
              max={4}
              step={1}
              value={form.priceRange}
              onChange={(event) => update("priceRange", Number(event.target.value))}
              className="range"
            />
            <p className="hint">Papan hijau untuk Rp, kuning RpRp, merah RpRpRp ke atas.</p>
          </div>

          <div className="submit-row">
            <button type="submit" className="btn btn-primary" disabled={!valid}>
              Pasang kios
            </button>
            <p className="hint" aria-live="polite">
              {valid ? "Disimpan di browser ini dan langsung muncul di denah." : `Belum bisa dipasang. ${firstError}`}
            </p>
          </div>
        </form>

        <aside className="board" aria-label="Pratinjau papan">
          <p className="board-head">Pratinjau papan</p>
          <div className={`sign facade sign-${stallTone(form.priceRange)}`}>
            <div className="sign-meta">
              <span>Kios baru</span>
              <span>{selectedTags.slice(0, 2).map((t) => TAG_META[t as keyof typeof TAG_META]?.label ?? t).join(", ")}</span>
            </div>
            <div className="sign-name display">{previewName}</div>
          </div>
          <p className="board-desc">{form.description.trim() || "Deskripsi belum diisi."}</p>
        </aside>
      </div>
    </div>
  );
}
