"use client";

import { useState } from "react";
import Link from "next/link";
import { LAB_ITEMS, type ExperimentCategory } from "../lib/catalog";

const FILTERS: Array<"Todo" | ExperimentCategory> = [
  "Todo",
  "Juego",
  "Demo",
  "Herramienta",
];

export default function LabsFilterGrid() {
  const [filter, setFilter] = useState<"Todo" | ExperimentCategory>("Todo");
  const visible =
    filter === "Todo"
      ? LAB_ITEMS
      : LAB_ITEMS.filter((item) => item.category === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        {FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
              filter === cat
                ? "border-[#bef264] bg-[#bef264] text-black"
                : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visible.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-white/12 bg-[#0b1111] p-8 flex flex-col justify-between hover:border-[#bef264]/50 transition-colors"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#06e0da]">
                  {item.category}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${
                    item.status === "live"
                      ? "bg-[#bef264] text-black"
                      : "border border-white/20 text-white/65"
                  }`}
                >
                  {item.statusLabel}
                </span>
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase text-white mb-3">
                {item.title}
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-[#eef3f2]/75">
                {item.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-white/50">{item.meta}</span>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#06e0da] hover:text-white transition-colors"
                >
                  {item.cta} ↗
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#bef264] hover:text-white transition-colors"
                >
                  {item.cta} →
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
