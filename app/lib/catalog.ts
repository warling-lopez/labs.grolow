export type ExperimentCategory = "Juego" | "Demo" | "Herramienta";

export type GameEntry = {
  code: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: "playable" | "upcoming";
  statusLabel: string;
  engine: string;
  platform: string;
  size?: string;
  href?: string;
  image?: string;
  tags: string[];
};

export type LabItem = {
  code: string;
  id: string;
  category: ExperimentCategory;
  title: string;
  description: string;
  status: "live" | "wip";
  statusLabel: string;
  href: string;
  external?: boolean;
  cta: string;
  meta: string;
};

export const GAMES: GameEntry[] = [
  {
    code: "GAME-02",
    slug: "tao",
    image: "/games/tao/capturas/tres-contra-el-coloso.webp",
    title: "El Libro del Tao: La Isla",
    tagline: "Combate multijugador de tinta y equilibrio para 2 a 4 amigos.",
    description:
      "Crea una sala privada, comparte el enlace y elige: duelo entre amigos o cooperativo contra un jefe. También se puede jugar en solitario en cinco santuarios.",
    status: "playable",
    statusLabel: "Jugable ahora",
    engine: "Babylon.js · WebGL 2",
    platform: "Escritorio · táctil en prueba",
    href: "/games/tao",
    tags: ["Multijugador", "Cooperativo", "PvP", "3D"],
  },
  {
    code: "GAME-01",
    slug: "simulation",
    title: "Simulación",
    tagline: "Experiencia 3D interactiva exportada desde Godot 4.7.2.",
    description:
      "Corre directamente en el navegador mediante WebGL 2. El paquete de mundo se transmite en 3 bloques verificados para cargarse sin instaladores ni descargas previas.",
    status: "playable",
    statusLabel: "Jugable ahora",
    engine: "Godot 4.7.2 · WebGL 2",
    platform: "Escritorio (ratón + teclado)",
    size: "~134 MB",
    href: "/games/simulation",
    tags: ["3D", "WebGL 2", "Godot 4", "Streaming"],
  },
  {
    code: "GAME-03",
    slug: "proximo-prototipo",
    title: "Prototipo Arcade Web",
    tagline: "Siguiente experimento ligero pensado también para móvil y escritorio.",
    description:
      "Espacio reservado para el próximo micro-juego o prueba de mecánicas que liberemos desde el laboratorio de Grolow Studio.",
    status: "upcoming",
    statusLabel: "En desarrollo",
    engine: "Godot 4 / Web",
    platform: "Móvil y escritorio",
    tags: ["Próximamente", "Arcade", "Labs"],
  },
];

export const LAB_ITEMS: LabItem[] = [
  {
    code: "EXP-05",
    id: "tao",
    category: "Juego",
    title: "El Libro del Tao: La Isla",
    description:
      "Duelos privados y cooperativo de 2 a 4 jugadores. Crea una sala, comparte el enlace y pelea con tus amigos sin instalar nada.",
    status: "live",
    statusLabel: "En vivo",
    href: "/games/tao",
    cta: "Jugar con amigos",
    meta: "Babylon.js · Multijugador",
  },
  {
    code: "EXP-01",
    id: "simulation",
    category: "Juego",
    title: "Simulación",
    description:
      "Nuestro primer juego web publicado en Labs. Exportado en Godot 4.7.2 (WebGL 2) con carga fragmentada por streaming.",
    status: "live",
    statusLabel: "En vivo",
    href: "/games/simulation",
    cta: "Jugar ahora",
    meta: "Godot 4.7.2 · ~134 MB",
  },
  {
    code: "EXP-02",
    id: "openwally",
    category: "Herramienta",
    title: "OpenWally",
    description:
      "Asistente y Gateway de IA local-first de Grolow Studio para automatizar tareas reales en WhatsApp, Telegram, Discord, Slack y escritorio.",
    status: "live",
    statusLabel: "Open Source",
    href: "https://github.com/warling-lopez/OpenWally",
    external: true,
    cta: "Ver en GitHub",
    meta: "TypeScript · Local-first AI",
  },
  {
    code: "EXP-03",
    id: "play-academias",
    category: "Demo",
    title: "PLAY Academias",
    description:
      "Demo marca blanca de gestión para academias deportivas: panel administrativo web + portal móvil para padres.",
    status: "wip",
    statusLabel: "Demo Studio",
    href: "https://studio.grolow.com/#productos",
    external: true,
    cta: "Ver en Studio",
    meta: "Web App · Multi-rol",
  },
  {
    code: "EXP-04",
    id: "free-tools",
    category: "Herramienta",
    title: "Micro-herramientas gratuitas",
    description:
      "Colección abierta de utilidades rápidas, generadores y experimentos web que iremos soltando gratis para desarrolladores y creadores.",
    status: "wip",
    statusLabel: "En preparación",
    href: "https://studio.grolow.com/#contacto",
    external: true,
    cta: "Proponer idea",
    meta: "Web · Gratis",
  },
];
