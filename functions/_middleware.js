import { PAGES_CSP } from "../shared/pages-security.mjs";
import { TYPING_CSP } from "../shared/typing-security.mjs";
import { STATIC_ASSET_PATHS, PUBLIC_HTML } from "../shared/pages-cache-assets.mjs";
import { AUDIO_WORKER_CSP, AUDIO_WORKER_PATH, AUDIO_EXPORT_WORKER_PATH, AUDIO_EXPORT_WORKER_CSP } from "../shared/audio-separator-security.mjs";

import { legacyDownloadRoute } from "../shared/download-routes.mjs";

const NO_STORE = "private, no-store, max-age=0";

// Cloudflare reads this response nonce when authorizing its injected JSD scripts.
// Retain the reviewed hashes for our own inline code and event handlers.
function htmlSecurityPolicy(policy = PAGES_CSP) {
  const bytes = crypto.getRandomValues(new Uint8Array(18));
  const nonce = btoa(String.fromCharCode(...bytes));
  return policy.replace("script-src ", `script-src 'nonce-${nonce}' `);
}

const ENABLED_VALUES = new Set(["1", "true", "yes", "on"]);
const DISABLED_VALUES = new Set(["0", "false", "no", "off"]);
const DEFAULT_MESSAGE = "Pati ekibimiz sunucuların kablolarını düzeltiyor. Kısa süre sonra yeniden buradayız.";
const MAINTENANCE_ASSET_PATH = "/maintenance";
const CONFIG_ASSET_PATH = "/maintenance-config.json";

function cleanText(value, fallback, maxLength) {
  const normalized = String(value || "").trim();
  return (normalized || fallback).slice(0, maxLength);
}

function maintenanceConfig(env, fileConfig = {}) {
  const rawMode = String(env.MAINTENANCE_MODE || "workflow").trim().toLowerCase();
  const workflowManaged = !ENABLED_VALUES.has(rawMode) && !DISABLED_VALUES.has(rawMode);
  const source = workflowManaged ? fileConfig : env;
  const retryCandidate = Number.parseInt(
    workflowManaged ? source.retryAfter || "900" : source.MAINTENANCE_RETRY_AFTER || "900",
    10,
  );
  const retryAfter = Number.isFinite(retryCandidate)
    ? Math.min(86400, Math.max(60, retryCandidate))
    : 900;

  return {
    active: ENABLED_VALUES.has(rawMode) || (workflowManaged && fileConfig.active === true),
    title: cleanText(
      workflowManaged ? source.title : source.MAINTENANCE_TITLE,
      "Kısa bir pati molası",
      80,
    ),
    message: cleanText(
      workflowManaged ? source.message : source.MAINTENANCE_MESSAGE,
      DEFAULT_MESSAGE,
      240,
    ),
    until: cleanText(workflowManaged ? source.until : source.MAINTENANCE_UNTIL, "", 64),
    retryAfter,
  };
}

async function loadFileConfig(context) {
  try {
    const response = await context.env.ASSETS.fetch(new URL(CONFIG_ASSET_PATH, context.request.url));
    if (!response.ok) return {};
    const config = await response.json();
    return config && typeof config === "object" && !Array.isArray(config) ? config : {};
  } catch (_) {
    return {};
  }
}

function statusResponse(config, method) {
  const body = method === "HEAD" ? null : JSON.stringify(config);
  return new Response(body, {
    status: 200,
    headers: {
      "Cache-Control": NO_STORE,
      "CDN-Cache-Control": "no-store",
      "Cloudflare-CDN-Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      "X-Maintenance-Mode": config.active ? "active" : "inactive",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

async function maintenancePage(context, config, previewOnly = false) {
  const assetUrl = new URL(MAINTENANCE_ASSET_PATH, context.request.url);
  const assetResponse = await context.env.ASSETS.fetch(assetUrl);
  const headers = new Headers(assetResponse.headers);
  const isUnavailable = config.active && !previewOnly;

  headers.set("Cache-Control", NO_STORE);
  headers.set("CDN-Cache-Control", "no-store");
  headers.set("Cloudflare-CDN-Cache-Control", "no-store");
  headers.set("Content-Security-Policy", htmlSecurityPolicy());
  headers.set("Content-Language", "tr");
  headers.set("X-Maintenance-Mode", config.active ? "active" : "inactive");
  headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  if (isUnavailable) {
    headers.set("Retry-After", String(config.retryAfter));
  } else {
    headers.delete("Retry-After");
  }

  return new Response(context.request.method === "HEAD" ? null : assetResponse.body, {
    status: isUnavailable ? 503 : 200,
    statusText: isUnavailable ? "Service Unavailable" : "OK",
    headers,
  });
}

// Cache only the deployment's unpersonalized HTML. Maintenance and the CSP
// nonce are evaluated for every request, including hits and HEAD requests.
async function staticPage(context) {
  const { request } = context;
  const url = new URL(request.url);
  const revision = PUBLIC_HTML.get(url.pathname);
  const cache = globalThis.caches?.default;
  if (!cache || !revision || url.search || !["GET", "HEAD"].includes(request.method) ||
      ["Authorization", "Cookie", "Range", "If-None-Match", "If-Modified-Since",
       "If-Match", "If-Unmodified-Since", "If-Range"].some(h => request.headers.has(h)) ||
      /no-store|no-cache/i.test(request.headers.get("Cache-Control") || "")) {
    return { response: await context.next(), state: "BYPASS" };
  }
  const key = new Request(url.origin + "/__zenith_html/" + revision + url.pathname);
  try {
    const cached = await cache.match(key);
    if (cached) return { response: cached, state: "HIT" };
  } catch {
    return { response: await context.next(), state: "BYPASS" };
  }
  // Fetch a canonical GET without forwarding request headers or query data.
  const response = await context.env.ASSETS.fetch(new Request(url.href, {redirect:"manual"}));
  const h = response.headers;
  if (response.status !== 200 || !/^text\/html\b/i.test(h.get("Content-Type") || "") ||
      h.has("Set-Cookie") || h.has("Content-Range") ||
      /private|no-store/i.test(h.get("Cache-Control") || "") ||
      (h.get("Vary") || "").split(",").some(v => v.trim() && v.trim().toLowerCase() !== "accept-encoding")) {
    return { response, state: "BYPASS" };
  }
  const entry = new Response(response.clone().body, response);
  entry.headers.set("Cache-Control", "public, max-age=300");
  entry.headers.delete("CDN-Cache-Control");
  entry.headers.delete("Cloudflare-CDN-Cache-Control");
  entry.headers.delete("Content-Security-Policy");
  const save = cache.put(key, entry).catch(() => console.warn("Public HTML cache write failed"));
  if (context.waitUntil) context.waitUntil(save);
  else await save;
  return { response, state: "MISS" };
}

async function pageResponse(context) {
  const { response, state } = await staticPage(context);
  const headers = new Headers(response.headers);
  const isHtml = (headers.get("Content-Type") || "").includes("text/html");
  const isPrivate =
    !["GET", "HEAD"].includes(context.request.method) ||
    context.request.headers.has("Authorization") ||
    context.request.headers.has("Cookie") ||
    headers.has("Set-Cookie");

  if (isHtml) {
    const typing = /^\/(?:(?:en|de|fr|ru|vi|zh|ja|es|az|hi|id|pt-BR)\/)?typing(?:\.html)?\/?$/.test(new URL(context.request.url).pathname);
    headers.set("Content-Security-Policy", htmlSecurityPolicy(typing ? TYPING_CSP : PAGES_CSP));
  }
  headers.set("Cache-Control", isPrivate || response.status >= 400 || !isHtml
    ? NO_STORE
    : "public, max-age=0, must-revalidate");
  // Only the inner template is shared. Never replay a finished CSP nonce.
  headers.set("X-ZenithW-Cache", state);
  headers.set("CDN-Cache-Control", "no-store");
  headers.set("Cloudflare-CDN-Cache-Control", "no-store");
  return new Response(context.request.method === "HEAD" ? null : response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname === "/settings/" && ["GET", "HEAD"].includes(context.request.method)) {
    const destination = new URL(url);
    destination.pathname = "/settings";
    return new Response(null, { status: 301, headers: { Location: destination.href, "Cache-Control": "public, max-age=3600" } });
  }
  if ([AUDIO_WORKER_PATH, AUDIO_EXPORT_WORKER_PATH].includes(url.pathname) && ["GET", "HEAD"].includes(context.request.method)) {
    const response = await context.next();
    const headers = new Headers(response.headers);
    headers.set("Content-Security-Policy", url.pathname === AUDIO_EXPORT_WORKER_PATH ? AUDIO_EXPORT_WORKER_CSP : AUDIO_WORKER_CSP);
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    headers.set("CDN-Cache-Control", "no-store");
    return new Response(response.body, { status: response.status, headers });
  }
  const legacy = legacyDownloadRoute(url.pathname);
  if (legacy && ["GET", "HEAD"].includes(context.request.method)) {
    const destination = new URL(legacy, url.origin);
    destination.search = url.search;
    return new Response(null, { status: 301, headers: { Location: destination.href, "Cache-Control": "public, max-age=3600" } });
  }
  // Backstop if a deployment forgets _routes.json. Only known public assets
  // skip the gate; an API path ending in .js/.png never matches this allowlist.
  const isSyntheticFixture = url.pathname.startsWith("/monitoring/zenithw-synthetic/");
  if (["GET", "HEAD"].includes(context.request.method) && (STATIC_ASSET_PATHS.has(url.pathname) || isSyntheticFixture)) {
    return context.next();
  }
  const config = maintenanceConfig(context.env, await loadFileConfig(context));

  if (url.pathname === "/maintenance-status") {
    if (context.request.method !== "GET" && context.request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: {
        Allow: "GET, HEAD",
        "Cache-Control": NO_STORE,
        "CDN-Cache-Control": "no-store",
        "Cloudflare-CDN-Cache-Control": "no-store",
      } });
    }
    return statusResponse(config, context.request.method);
  }

  // Bakım ekranı kapalıyken tasarımın güvenli biçimde önizlenebilmesini sağlar.
  if (url.pathname === "/maintenance" || url.pathname === "/maintenance.html") {
    return maintenancePage(context, config, true);
  }

  // Arama motorları ve alan adı doğrulaması bakım sırasında da bu dosyalara ulaşabilsin.
  if (
    !config.active ||
    url.pathname === "/robots.txt" ||
    url.pathname === "/sitemap.xml" ||
    url.pathname === "/status" ||
    url.pathname === "/status.html" ||
    url.pathname.startsWith("/.well-known/")
  ) {
    return pageResponse(context);
  }

  return maintenancePage(context, config);
}

export { maintenanceConfig };
