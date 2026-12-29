"use client";

import { useState } from "react";
import Image from "next/image";

const SHOTS = [
  { file: "tres-contra-el-coloso", title: "Cooperativo: tres jugadores contra el Guardián Acorazado de Jade" },
  { file: "elige-tu-clase", title: "Abre un rollo y elige tu clase" },
  { file: "diez-rostros", title: "Diez rostros, peinados y ropas para tu guerrero" },
  { file: "isla-abierta", title: "Mundo abierto: la isla de Hokkaido" },
  { file: "la-invocadora", title: "La Invocadora y las criaturas de sus pactos" },
  { file: "rugido-oni", title: "Rugido del Condenado: el Samurái llama a un oni de fuego" },
  { file: "en-combate", title: "Así se ve en combate, contra la Dama del Loto Inmortal" },
  { file: "vestidor", title: "El vestidor: cambia rostro, cabello, sombrero y ropa" },
  { file: "yura", title: "Yura, la Hoja de Escarcha, en el Patio de la Luna Helada" },
  { file: "manada-de-lobos", title: "Una manada de lobos y un tengu en las afueras de Hokkaido" },
  { file: "dragon-de-marea", title: "Dragón de Marea Negra: la Asesina en el Claustro de las Mil Hojas" },
  { file: "taberna-del-umbral", title: "La Taberna del Umbral: contratos, equipo y portales en el mundo de Yomi" },
];

const src = (file: string) => `/games/tao/fotos/${file}.webp`;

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
