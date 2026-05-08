/**
 * KirtanXCards — Spotify API Proxy
 * Runs on Vercel Edge. Credentials live in env vars, never exposed to client.
 * 
 * GET /api/spotify?q=<query>          → search tracks
 * GET /api/spotify?action=ping        → test connection
 */
export const config = { runtime: 'edge' };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

async function getToken() {
  const id  = process.env.SPOTIFY_CLIENT_ID;
  const sec = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !sec) throw new Error('API not configured');

  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': 'Basic ' + btoa(id + ':' + sec),
    },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) throw new Error('Spotify auth failed (' + res.status + ')');
  const { access_token } = await res.json();
  return access_token;
}

export default async function handler(req) {
  // OPTIONS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS });
  }

  const { searchParams } = new URL(req.url);
  const action = searchParams.get('action');
  const q      = searchParams.get('q');

  try {
    const token = await getToken();

    // ── Ping / test connection ──────────────────────────
    if (action === 'ping') {
      return new Response(
        JSON.stringify({ ok: true, message: 'Spotify connected ✓' }),
        { status: 200, headers: { ...CORS, 'Content-Type': 'application/json' } }
      );
    }

    // ── Search ─────────────────────────────────────────
    if (!q || q.trim().length < 1) {
      return new Response(
        JSON.stringify({ error: 'Query required' }),
        { status: 400, headers: { ...CORS, 'Content-Type': 'application/json' } }
      );
    }

    const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(q)}&type=track&limit=10`;
    const spRes = await fetch(url, {
      headers: { 'Authorization': 'Bearer ' + token }
    });
    const data = await spRes.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        ...CORS,
        'Content-Type': 'application/json',
        'Cache-Control': 's-maxage=60, stale-while-revalidate=120',
      },
    });

  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      { status: 500, headers: { ...CORS, 'Content-Type': 'application/json' } }
    );
  }
}
