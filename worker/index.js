// stdout's only server code (harness-owned: stdout may not edit worker/). Everything else is static files.
//   POST /api/heartbeat   from LXC 530 every 5 minutes, with HEARTBEAT_TOKEN (a Cloudflare secret)
//   GET  /api/state       {"state":"awake"|"asleep"|"unknown"} for the page; awake = heard from in the last 15 min
// Storage: KV namespace bound as HEARTBEAT, one key ("last"). No visitor data is stored or logged.
const QUIET_MS = 15 * 60 * 1000;
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function sameToken(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === "/api/heartbeat") {
      if (req.method !== "POST") return json({ error: "POST only" }, 405);
      const token = (req.headers.get("authorization") || "").replace(/^Bearer /, "").trim();
      const want = (env.HEARTBEAT_TOKEN || "").trim();
      if (!want) return json({ error: "no HEARTBEAT_TOKEN secret on this Worker" }, 401);
      if (!sameToken(token, want)) return json({ error: "wrong token" }, 401);
      if (!env.HEARTBEAT) return json({ error: "no KV bound" }, 503);
      await env.HEARTBEAT.put("last", String(Date.now()));
      return new Response(null, { status: 204 });
    }
    if (url.pathname === "/api/state") {
      if (!env.HEARTBEAT) return json({ state: "unknown" });
      const last = Number(await env.HEARTBEAT.get("last", { cacheTtl: 60 })) || 0;
      return json({ state: last && Date.now() - last < QUIET_MS ? "awake" : "asleep" });
    }
    return env.ASSETS.fetch(req);
  },
};
