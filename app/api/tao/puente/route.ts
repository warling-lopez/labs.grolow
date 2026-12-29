/**
 * Puente (TURN de Cloudflare) para jugadores cuyas redes no se dejan conectar directo.
 * Las dos claves viven solo en Vercel; el juego recibe un permiso que caduca. Sin claves, responde vacío y se juega
 * como siempre, con conexión directa.
 */
export const dynamic = "force-dynamic";

const HOURS = 12;
const ALLOWED = /^https:\/\/(labs\.grolow\.com|([a-z0-9-]+\.)*itch\.zone|([a-z0-9-]+\.)*itch\.io)$/;

export async function GET(request: Request) {
  const origin = request.headers.get("origin");
  const headers: Record<string, string> = { "Cache-Control": "no-store", Vary: "Origin" };
  if (origin && ALLOWED.test(origin)) headers["Access-Control-Allow-Origin"] = origin;
  // El navegador no manda «origin» desde la misma página, pero sí dice de dónde viene la petición.
  const own = request.headers.get("sec-fetch-site") === "same-origin";
  // El motivo ayuda a saber qué falta sin enseñar ninguna clave.
  const none = (motivo: string) => Response.json({ iceServers: [], motivo }, { headers });
  if (!own && !headers["Access-Control-Allow-Origin"]) return Response.json({ iceServers: [] }, { status: 403, headers });

  const id = process.env.TAO_TURN_KEY_ID?.trim();
  const token = process.env.TAO_TURN_KEY_TOKEN?.trim();
  if (!id || !token) return none(!id && !token ? "faltan las dos claves" : !id ? "falta TAO_TURN_KEY_ID" : "falta TAO_TURN_KEY_TOKEN");
  try {
    const answer = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(id)}/credentials/generate-ice-servers`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ttl: HOURS * 3600 }),
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (!answer.ok) {
      console.error("Puente TURN:", answer.status);
      return none("cloudflare " + answer.status);
    }
    const data = (await answer.json()) as { iceServers?: RTCIceServer | RTCIceServer[] };
    // Los navegadores bloquean el puerto 53 y perderían tiempo con él.
    const iceServers = [data.iceServers ?? []]
      .flat()
      .map((s) => ({ ...s, urls: [s.urls].flat().filter((u) => /^turns?:/.test(u) && !/:53(\?|$)/.test(u)) }))
      .filter((s) => s.urls.length);
    return Response.json({ iceServers }, { headers });
  } catch (error) {
    console.error("Puente TURN:", error instanceof Error ? error.name : "error");
    return none("cloudflare no respondió");
  }
}
