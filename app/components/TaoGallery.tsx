"use client";

import { useState } from "react";
import Image from "next/image";

const SHOTS = [
  { file: "cooperativo", title: "Bastión del Sello Bagua: tres jugadores contra el Guardián Acorazado de Jade" },
  { file: "mundo-cielo", title: "Ruinas del Cielo Partido: una oleada en la nieve" },
  { file: "mundo-claustro", title: "Claustro de las Mil Hojas: pelea bajo la luna" },
  { file: "mundo-loto", title: "Altar del Loto Inmortal: pociones y enemigos por toda la isla" },
  { file: "mundo-volcan", title: "Bastión del Sello Bagua: el cráter del volcán" },
  { file: "jefe-hojas", title: "El General de las Mil Hojas" },
  { file: "jefe-sabio", title: "El Sabio de la Máscara Blanca" },
  { file: "guerreros", title: "Elige guerrero, mundo y nombre" },
];

const src = (file: string) => `/games/tao/capturas/${file}.webp`;

export default function TaoGallery() {
  const [index, setIndex] = useState(0);
  const shot = SHOTS[index];
  const move = (step: number) => setIndex((i) => (i + step + SHOTS.length) % SHOTS.length);

  return (
    <section
      aria-label="Imágenes del juego"
      className="lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-4"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div>
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_30px_90px_-25px_rgba(6,224,218,0.35)]">
          <Image
            key={shot.file}
            src={src(shot.file)}
            alt={shot.title}
            fill
            preload={index === 0}
            sizes="(min-width: 1024px) 912px, 100vw"
            className="object-cover"
          />
          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => move(step)}
              aria-label={step < 0 ? "Imagen anterior" : "Imagen siguiente"}
              className={`absolute top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-black/60 text-xl text-white hover:bg-[#06e0da] hover:text-[#09090b] transition-colors cursor-pointer ${
                step < 0 ? "left-3" : "right-3"
              }`}
            >
              {step < 0 ? "‹" : "›"}
            </button>
          ))}
        </div>

        <p aria-live="polite" className="mt-3 text-sm font-semibold text-zinc-200">
          {shot.title}
        </p>
      </div>

      <div className="mt-3 lg:mt-0 grid grid-cols-4 lg:grid-cols-2 content-start gap-2 sm:gap-3">
        {SHOTS.map((s, i) => (
          <button
            key={s.file}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ver: ${s.title}`}
            aria-pressed={i === index}
            className={`relative aspect-video overflow-hidden rounded-lg border-2 transition cursor-pointer ${
              i === index ? "border-[#06e0da]" : "border-transparent opacity-65 hover:opacity-100"
            }`}
          >
            <Image
              src={src(s.file)}
              alt=""
              fill
              sizes="(min-width: 1024px) 150px, 25vw"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
