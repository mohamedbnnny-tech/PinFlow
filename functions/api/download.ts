import type { PagesContext } from './_middleware';

function isAllowedPinterestUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host === 'pin.it' ||
      host.endsWith('.pin.it') ||
      host === 'pinterest.com' ||
      host.endsWith('.pinterest.com') ||
      /^([a-z]{2}\.)?pinterest\.[a-z.]{2,}$/i.test(host)
    );
  } catch {
    return false;
  }
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  try {
    const body = (await context.request.json()) as { url?: unknown };
    const targetUrl = typeof body.url === 'string' ? body.url.trim() : '';

    if (!targetUrl || !isAllowedPinterestUrl(targetUrl)) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Please provide a valid public Pinterest URL.' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }

    const upstreamRes = await fetch('https://cobalt.tools', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url: targetUrl }),
      signal: AbortSignal.timeout(8000),
    });

    const data = await upstreamRes.json();
    return new Response(JSON.stringify(data), {
      status: upstreamRes.ok ? 200 : upstreamRes.status,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Download extraction timed out or failed.' }),
      {
        status: 502,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      }
    );
  }
}
