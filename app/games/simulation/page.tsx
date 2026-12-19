import type { Metadata } from "next";
import SimulationPlayer from "../../components/SimulationPlayer";

export const metadata: Metadata = {
  title: "Simulación",
  description:
    "Juega Simulación a pantalla completa en el navegador. Versión web exportada desde Godot 4.7.2 (WebGL 2) en Grolow Labs.",
};

export default function SimulationPage() {
  return <SimulationPlayer />;
}
