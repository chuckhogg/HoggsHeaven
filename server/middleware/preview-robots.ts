/**
 * Keep the preview hosts out of search results without putting a global
 * X-Robots-Tag on the production domain. Static _headers cannot vary by host,
 * and dev.hoggsheaven.farm, *.pages.dev, and hoggsheaven.farm share one Pages
 * deployment, so this runs in the worker for document responses.
 */
interface RobotsEvent {
  url: URL;
  req: { headers: Headers };
}

function requestHost(event: RobotsEvent): string {
  const raw = event.req.headers.get("x-forwarded-host") ?? event.req.headers.get("host") ?? event.url.host;
  return raw.split(",")[0]?.trim().toLowerCase().replace(/:\d+$/, "") ?? "";
}

function isPreviewHost(host: string): boolean {
  return host === "dev.hoggsheaven.farm" || host.endsWith(".pages.dev");
}

export default async function previewRobotsMiddleware(
  event: RobotsEvent,
  next: () => unknown | Promise<unknown>,
): Promise<unknown> {
  const result = await next();
  if (!isPreviewHost(requestHost(event))) return result;
  if (result instanceof Response) {
    const headers = new Headers(result.headers);
    headers.set("x-robots-tag", "noindex, nofollow");
    return new Response(result.body, {
      status: result.status,
      statusText: result.statusText,
      headers,
    });
  }
  return result;
}
