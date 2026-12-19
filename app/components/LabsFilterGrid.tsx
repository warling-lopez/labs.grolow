"use client";

import { useState } from "react";
import Link from "next/link";
import { LAB_ITEMS, type ExperimentCategory } from "../lib/catalog";

const FILTERS: Array<"Todo" | ExperimentCategory> = [
  "Todo",
  "Juego",
  "Herramienta",
  "Demo",
];

export default function LabsFilterGrid() {
  const [filter, setFilter] = useState<"Todo" | ExperimentCategory>("Todo");

  const visible =
    filter === "Todo"
      ? LAB_ITEMS
      : LAB_ITEMS.filter((item) => item.category === filter);

  function countFor(cat: "Todo" | ExperimentCategory) {
    if (cat === "Todo") return LAB_ITEMS.length;
    return LAB_ITEMS.filter((i) => i.category === cat).length;
  }

  return (
    <div>
      {/* Mobile-friendly horizontal scroll pill bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
        {FILTERS.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer ${
                active
                  ? "border-[#bef264] bg-[#bef264] text-[#09090b]"
                  : "border-white/12 bg-[#141519] text-zinc-300 hover:border-white/30 hover:text-white"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                  active ? "bg-black/15 text-black" : "bg-white/8 text-zinc-400"
                }`}
              >
                {countFor(cat)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {visible.map((item) => (
          <article
            key={item.id}
            className="labs-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition-colors"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-zinc-500">
                    {item.code}
                  </span>
                  <span className="text-zinc-700">/</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#06e0da]">
                    {item.category}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                    item.status === "live"
                      ? "bg-[#bef264]/15 text-[#bef264] border border-[#bef264]/35"
                      : "bg-white/5 text-zinc-400 border border-white/12"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      item.status === "live" ? "bg-[#bef264]" : "bg-zinc-500"
                    }`}
                  />
                  {item.statusLabel}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                {item.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-mono text-xs text-zinc-400">{item.meta}</span>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06e0da] hover:text-white transition-colors"
                >
                  <span>{item.cta}</span>
                  <span>↗</span>
                </a>
              ) : (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#bef264] hover:text-white transition-colors"
                >
                  <span>{item.cta}</span>
                  <span>→</span>
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
