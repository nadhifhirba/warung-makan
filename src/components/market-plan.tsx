"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

import type { Place, Zone } from "@/lib/store";
import { JENIS_TAGS, TAG_META } from "@/lib/catalog";
import { ZONES, stallCodes, zoneMembers } from "@/lib/stall";

const BOXES: Record<Zone, { x: number; y: number; w: number; h: number }> = {
  barat: { x: 0, y: 0, w: 112, h: 190 },
  pusat: { x: 124, y: 0, w: 232, h: 190 },
  timur: { x: 368, y: 0, w: 112, h: 190 },
  selatan: { x: 0, y: 202, w: 480, h: 98 },
};

const LABEL_H = 26;
const PAD = 8;
const GAP = 6;

const DISHES = [
  "Bubur", "Nasi", "Soto", "Mie", "Martabak", "Sate", "Kopi", "Seafood", "Warteg", "Bakso", "Roti", "Ayam",
  "Gorengan", "Bebek", "Ikan", "Pecel", "Gado-gado", "Ketoprak", "Rawon", "Gudeg", "Pempek", "Siomay", "Batagor",
  "Lontong", "Ketupat", "Bakmi", "Kwetiau", "Seblak", "Es", "Teh", "Pisang", "Tahu", "Sop", "Sup", "Iga", "Kambing",
];

function foodOf(place: Place): string {
  const first = place.name.trim().split(/\s+/)[0] ?? "";
  const dish = DISHES.find((d) => d.toLowerCase() === first.toLowerCase());
  if (dish) return dish;
  const tag = (place.tags ?? []).find((t) => (JENIS_TAGS as readonly string[]).includes(t));
  return tag ? TAG_META[tag as keyof typeof TAG_META].label : "";
}

type Props = {
  places: Place[];
  visibleIds?: Set<string>;
  currentId?: string;
  label: string;
};

export function MarketPlan({ places, visibleIds, currentId, label }: Props) {
  const codes = stallCodes(places);
  const [shown, setShown] = useState<{ id: string; x: number; y: number; w: number; touch?: boolean } | null>(null);
  const lastPointer = useRef("mouse");
  const shownPlace = shown ? places.find((p) => p.id === shown.id) : undefined;
  const tagText = shownPlace ? `${codes[shownPlace.id]} ${shownPlace.name}${shown?.touch ? ", ketuk lagi" : ""}` : "";
  const textRef = useRef<SVGTextElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const b = el.getBBox();
    setBox({ w: b.width, h: b.height });
  }, [tagText]);
  const tagW = (box.w || tagText.length * 7.4) + 20;
  const tagH = (box.h || 18) + 10;
  const tagX = shown ? Math.min(480 - tagW - 2, Math.max(2, shown.x + shown.w / 2 - tagW / 2)) : 0;
  const tagY = shown ? (shown.y > tagH + 6 ? shown.y - tagH - 6 : shown.y + 8) : 0;

  return (
    <svg className="plan" viewBox="0 0 480 300" role="group" aria-label={label}>
      {ZONES.map((zone) => {
        const box = BOXES[zone.id];
        const members = zoneMembers(places, zone.id);
        const innerW = box.w - PAD * 2;
        const innerH = box.h - LABEL_H - PAD;
        const n = Math.max(1, members.length);
        const cols = Math.max(1, Math.min(n, Math.round(Math.sqrt((n * innerW) / innerH))));
        const rows = Math.ceil(n / cols);
        const tw = (innerW - GAP * (cols - 1)) / cols;
        const th = (innerH - GAP * (rows - 1)) / rows;
        const ah = Math.min(14, th * 0.28);
        return (
          <g key={zone.id}>
            <rect className="zone-box" x={box.x + 1} y={box.y + 1} width={box.w - 2} height={box.h - 2} />
            <text className="zone-label" x={box.x + PAD} y={box.y + 18}>
              {zone.label}
            </text>
            {members.map((p, i) => {
              const order = ZONES.findIndex((z) => z.id === zone.id) * 6 + i;
              const x = box.x + PAD + (i % cols) * (tw + GAP);
              const y = box.y + LABEL_H + Math.floor(i / cols) * (th + GAP);
              const dim = visibleIds ? !visibleIds.has(p.id) : false;
              const here = p.id === currentId;
              return (
                <Link
                  key={p.id}
                  href={`/place/${p.id}`}
                  aria-label={`${codes[p.id]}, ${p.name}`}
                  aria-current={here ? "page" : undefined}
                  onPointerDown={(event) => {
                    lastPointer.current = event.pointerType;
                  }}
                  onClick={(event) => {
                    if (lastPointer.current !== "touch" || (shown?.id === p.id && shown.touch)) return;
                    event.preventDefault();
                    setShown({ id: p.id, x, y, w: tw, touch: true });
                  }}
                  onMouseEnter={() => setShown({ id: p.id, x, y, w: tw })}
                  onMouseLeave={() => setShown((s) => (s?.id === p.id && !s.touch ? null : s))}
                  onFocus={() => setShown({ id: p.id, x, y, w: tw })}
                  onBlur={() => setShown((s) => (s?.id === p.id && !s.touch ? null : s))}
                >
                  <g
                    key={dim ? "dim" : "lit"}
                    className={`tile${dim ? " tile-dim" : ""}${here ? " tile-here" : ""}${shown?.id === p.id ? " tile-picked" : ""}`}
                    style={{ "--i": order } as CSSProperties}
                  >
                    <title>{`${codes[p.id]} ${p.name}`}</title>
                    <rect className="tile-body" x={x} y={y} width={tw} height={th} />
                    <rect className="tile-awning" x={x} y={y} width={tw} height={ah} />
                    <text className="tile-code" x={x + tw / 2} y={y + th - (foodOf(p) ? 24 : 10)} textAnchor="middle">
                      {codes[p.id]}
                    </text>
                    {foodOf(p) ? (
                      <text className="tile-food" x={x + tw / 2} y={y + th - 8} textAnchor="middle" aria-hidden="true">
                        {foodOf(p)}
                      </text>
                    ) : null}
                  </g>
                </Link>
              );
            })}
          </g>
        );
      })}
      {shown && shownPlace ? (
        <g className="plan-tag" aria-hidden="true" pointerEvents="none">
          <rect x={tagX} y={tagY} width={tagW} height={tagH} rx={2} />
          <text ref={textRef} x={tagX + 10} y={tagY + tagH / 2} dominantBaseline="central">
            {tagText}
          </text>
        </g>
      ) : null}
    </svg>
  );
}
