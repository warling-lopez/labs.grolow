"use client";

import { useState } from "react";

export const TAO_GAME_URL = "/games/tao/jugar/index.html";

export default function TaoInvite() {
  const [code, setCode] = useState("");
  // Labs only hosts direct rooms, and their codes always start with P.
  const valid = /^P[A-Z2-9]{6}$/.test(code);

  return (
    <form
      action={TAO_GAME_URL}
      method="get"
      target="_blank"
      className="flex flex-col sm:flex-row gap-2.5"
    >
      <label htmlFor="sala" className="sr-only">
        Código de la sala
      </label>
      <input
        id="sala"
        name="sala"
        value={code}
        onChange={(e) =>
          setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7))
        }
        placeholder="Código de 7 caracteres"
        autoComplete="off"
        className="flex-1 min-w-0 min-h-12 rounded-xl border border-white/15 bg-black/40 px-4 font-mono text-sm uppercase tracking-widest text-white placeholder:normal-case placeholder:tracking-normal placeholder:text-zinc-500 focus:outline-none focus:border-[#06e0da]"
      />
      <button
        type="submit"
        disabled={!valid}
        className="min-h-12 px-6 rounded-xl bg-[#06e0da] text-[#09090b] text-sm font-extrabold hover:bg-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Entrar a la sala
      </button>
    </form>
  );
}
