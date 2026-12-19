export type ExperimentCategory = "Juego" | "Demo" | "Herramienta";

export type GameEntry = {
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
  tags: string[];
};

export type LabItem = {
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
    slug: "simulation",
    title: "Simulación",
    tagline: "Experiencia web interactiva exportada desde Godot 4.7.2.",
    description:
      "Corre directamente en tu navegador con WebGL 2. El paquete de datos se transmite por partes en tiempo real para cargarse rápido sin instalaciones ni descargas previas.",
    status: "playable",
    statusLabel: "Jugable ahora",
    engine: "Godot 4.7.2 · WebGL 2",
    platform: "Escritorio (ratón + teclado)",
    size: "~156 MB",
    href: "/games/simulation",
    tags: ["3D", "WebGL 2", "Godot 4", "Experimental"],
  },
  {
    slug: "proximo-prototipo",
    title: "Nuevo prototipo 2D/3D",
    tagline: "Próximo experimento jugable en preparación dentro de Labs.",
    description:
      "Espacio reservado para el próximo juego corto o demo de mecánicas que publiquemos desde Grolow Studio.",
    status: "upcoming",
    statusLabel: "En desarrollo",
    engine: "Godot 4 / Web",
    platform: "Navegador",
    tags: ["Próximamente", "Laboratorio"],
  },
];

export const LAB_ITEMS: LabItem[] = [
  {
    id: "simulation",
    category: "Juego",
    title: "Simulación",
    description:
      "Nuestro primer juego web publicado en Labs. Exportado en Godot 4.7.2 (WebGL 2) con carga fragmentada por streaming.",
    status: "live",
    statusLabel: "En vivo",
    href: "/games/simulation",
    cta: "Jugar ahora",
    meta: "Godot 4.7.2 · ~156 MB",
  },
  {
    id: "openwally",
    category: "Herramienta",
    title: "OpenWally",
    description:
      "Experimento de automatización y asistente con IA para tareas repetitivas en escritorio y flujo diario.",
    status: "live",
    statusLabel: "Open Source",
    href: "https://github.com/warling-lopez/OpenWally",
    external: true,
    cta: "Ver código",
    meta: "GitHub · IA",
  },
  {
    id: "play-academias",
    category: "Demo",
    title: "PLAY Academias",
    description:
      "Demo marca blanca de gestión para academias de béisbol: panel administrativo + vista para padres.",
    status: "wip",
    statusLabel: "Demo Studio",
    href: "https://studio.grolow.com/#proyectos",
    external: true,
    cta: "Ver en Studio",
    meta: "Web App · Multi-rol",
  },
  {
    id: "free-tools",
    category: "Herramienta",
    title: "Utilidades web gratuitas",
    description:
      "Mini herramientas de productividad, generadores rápidos y pruebas de interfaz que iremos liberando gratis en Labs.",
    status: "wip",
    statusLabel: "Próximamente",
    href: "https://studio.grolow.com/#contacto",
    external: true,
    cta: "Proponer una",
    meta: "Web · Gratis",
  },
];
