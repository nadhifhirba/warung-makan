"use client";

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

export default function AddPlacePage() {
  const addPlace = useFoodStore((state) => state.addPlace);
  const [form, setForm] = useState(initialForm);
  const [selectedTags, setSelectedTags] = useState<string[]>(["nasi"]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<string | null>(null);

  const update = (key: keyof typeof form, value: string | number) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 3) nextErrors.name = "Nama tempat minimal 3 karakter.";
    if (form.description.trim().length < 20) nextErrors.description = "Ceritakan sedikit lebih lengkap biar orang kebayang makanannya.";
    if (form.address.trim().length < 8) nextErrors.address = "Alamatnya terlalu singkat.";
    if (selectedTags.length === 0) nextErrors.tags = "Pilih minimal satu tag.";
    if (form.imageUrl.trim() && !/^https?:\/\//i.test(form.imageUrl.trim()) && !form.imageUrl.trim().startsWith("data:image/")) {
      nextErrors.imageUrl = "Masukkan URL gambar yang valid atau data:image/...";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    addPlace({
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

    setToast("Kios berhasil ditambahkan ke peta.");
    setForm(initialForm);
    setSelectedTags(["nasi"]);
    setErrors({});
    window.setTimeout(() => setToast(null), 2800);
  };

  const previewName = form.name.trim() || "Nama warung";

  return (
    <div>
      <h1 className="display page-title">Buka kios baru di peta</h1>
      <p className="page-lede">
        Isi data secukupnya, pilih tag yang paling pas, dan orang lain bisa menemukan warung andalanmu dari rasa yang
        mereka cari.
      </p>

      <div className="split">
        <form onSubmit={handleSubmit} className="form" noValidate>
          <div className="form-grid">
            <div>
              <label className="label" htmlFor="f-name">
                Nama tempat
              </label>
              <input
                id="f-name"
                className="field"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={errors.name ? true : undefined}
              />
              {errors.name ? <p className="err">{errors.name}</p> : null}
            </div>
            <div>
              <label className="label" htmlFor="f-address">
                Alamat
              </label>
              <input
                id="f-address"
                className="field"
                value={form.address}
                onChange={(event) => update("address", event.target.value)}
                aria-invalid={errors.address ? true : undefined}
              />
              {errors.address ? <p className="err">{errors.address}</p> : null}
            </div>
          </div>

          <div>
            <label className="label" htmlFor="f-desc">
              Deskripsi singkat
            </label>
            <textarea
              id="f-desc"
              className="field"
              value={form.description}
              onChange={(event) => update("description", event.target.value)}
              rows={5}
              aria-invalid={errors.description ? true : undefined}
            />
            {errors.description ? <p className="err">{errors.description}</p> : null}
          </div>

          <fieldset style={{ border: 0, padding: 0, minWidth: 0 }}>
            <legend className="label">Pilih tag</legend>
            <div className="legend-row">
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
            {errors.tags ? <p className="err">{errors.tags}</p> : null}
          </fieldset>

          <div className="form-grid">
            <div>
              <label className="label" htmlFor="f-img">
                Gambar URL
              </label>
              <input
                id="f-img"
                className="field"
                value={form.imageUrl}
                onChange={(event) => update("imageUrl", event.target.value)}
                aria-invalid={errors.imageUrl ? true : undefined}
              />
              {errors.imageUrl ? (
                <p className="err">{errors.imageUrl}</p>
              ) : (
                <p className="hint">Kosongkan, kios akan tampil dengan papan nama berwarna.</p>
              )}
            </div>
            <div>
              <label className="label" htmlFor="f-price">
                Kisaran harga: {formatPriceRange(form.priceRange)}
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
              <p className="hint">1 = ramah dompet, 4 = tetap sepadan untuk yang lagi lapar banget.</p>
            </div>
          </div>

          <div>
            <button type="submit" className="btn btn-red">
              Simpan warung
            </button>
            <p className="hint">Data disimpan lokal di browser kamu dan langsung muncul di peta.</p>
          </div>
        </form>

        <aside className="panel" aria-label="Pratinjau kios">
          <div className="panel-head">Pratinjau papan nama</div>
          <div className={`sign facade sign-${stallTone(previewName.toLowerCase())}`}>
            <div className="sign-meta">
              <span>Kios baru</span>
              <span>{selectedTags.slice(0, 2).join(", ")}</span>
            </div>
            <div className="sign-name">{previewName}</div>
          </div>
          <div className="panel-body">
            <p className="stall-desc">{form.description.trim() || "Deskripsi belum diisi."}</p>
          </div>
        </aside>
      </div>

      {toast ? (
        <div className="toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
