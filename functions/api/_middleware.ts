export interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
  env: Record<string, unknown>;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const MAX_PAYLOAD_BYTES = 8 * 1024; // 8KB

const ipHits = new Map<string, number[]>();

function jsonError(status: number, message: string, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify({ ok: false, error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.localhost')
  ) {
    return true;
  }

  // IPv4 private / loopback / link-local / CGNAT checks
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
  }

  // IPv6 ULA / link-local
  if (/^(fc|fd|fe80)/i.test(host)) return true;

  return false;
}

function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;
    if (isPrivateOrLocalHostname(parsed.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return false;
  }
  recent.push(now);
  ipHits.set(ip, recent);

  // Opportunistic cleanup to keep map bounded
  if (ipHits.size > 5000) {
    for (const [key, timestamps] of ipHits.entries()) {
      const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) ipHits.delete(key);
      else ipHits.set(key, active);
    }
  }
  return true;
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request, next } = context;

  // 1. Require a valid User-Agent header
  const userAgent = request.headers.get('User-Agent')?.trim() ?? '';
  if (userAgent.length < 4) {
    return jsonError(400, 'Missing or invalid User-Agent header.');
  }

  // 2. Per-IP sliding window rate limiting via CF-Connecting-IP (30 req/min)
  const clientIp =
    request.headers.get('CF-Connecting-IP')?.trim() ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';

  if (!checkRateLimit(clientIp)) {
    return jsonError(429, 'Rate limit exceeded. Please wait before trying again.', {
      'Retry-After': '60',
    });
  }

  // 3. Reject payloads larger than 8KB
  const contentLengthHeader = request.headers.get('Content-Length');
  if (contentLengthHeader) {
    const declaredSize = Number(contentLengthHeader);
    if (Number.isFinite(declaredSize) && declaredSize > MAX_PAYLOAD_BYTES) {
      return jsonError(400, 'Request payload exceeds 8KB limit.');
    }
  }

  // 4. SSRF & protocol checks on query URLs or JSON body URLs
  const reqUrl = new URL(request.url);
  const queryUrl = reqUrl.searchParams.get('url');
  if (queryUrl && !isSafeHttpsUrl(queryUrl)) {
    return jsonError(400, 'Invalid or disallowed URL. Public HTTPS URLs only.');
  }

  if (request.method === 'POST' || request.method === 'PUT') {
    const cloned = request.clone();
    const rawBody = await cloned.text();
    const byteLength = new TextEncoder().encode(rawBody).byteLength;
    if (byteLength > MAX_PAYLOAD_BYTES) {
      return jsonError(400, 'Request payload exceeds 8KB limit.');
    }

    if (rawBody) {
      try {
        const parsed = JSON.parse(rawBody) as { url?: unknown };
        if (typeof parsed.url === 'string' && !isSafeHttpsUrl(parsed.url)) {
          return jsonError(400, 'Invalid or disallowed target URL. Public HTTPS URLs only.');
        }
      } catch {
        return jsonError(400, 'Malformed JSON request body.');
      }
    }
  }

  try {
    return await next();
  } catch {
    return jsonError(500, 'Unexpected upstream processing error.');
  }
}
