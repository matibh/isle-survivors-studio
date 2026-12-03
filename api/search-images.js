const OPENVERSE_API = "https://api.openverse.org/v1/images/";
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";

function cleanText(value, max = 180) {
  return String(value || "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
}

function htmlText(value) {
  return String(value || "")
    .replace(/<br\s*\/?\s*>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

async function fetchJson(url, headers = {}) {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "TopFrameStudio/0.1 (open image search)",
      "Accept": "application/json",
      ...headers
    },
    signal: AbortSignal.timeout(8500)
  });
  if (!response.ok) throw new Error(`Provider returned ${response.status}`);
  return response.json();
}

async function searchOpenverse(query, limit) {
  const url = new URL(OPENVERSE_API);
  url.searchParams.set("q", query);
  url.searchParams.set("page_size", String(Math.min(8, limit)));
  url.searchParams.set("license_type", "all");
  url.searchParams.set("mature", "false");
  const data = await fetchJson(url);
  return (data.results || []).map((item) => ({
    id: `openverse-${item.id}`,
    title: cleanText(item.title || "Imagen sin título", 120),
    creator: cleanText(item.creator || "Autor no informado", 100),
    provider: "Openverse",
    license: cleanText([item.license, item.license_version].filter(Boolean).join(" "), 60) || "Licencia no informada",
    licenseUrl: item.license_url || "",
    thumbnail: (() => {
      for (const candidate of [item.thumbnail, item.url]) {
        try {
          const direct = new URL(candidate || "");
          if (
            ["upload.wikimedia.org", "thumb.wikimedia.org"].includes(direct.hostname) &&
            direct.pathname.startsWith("/wikipedia/commons/")
          ) return direct.href;
        } catch { /* Try the next provider URL. */ }
      }
      return item.id ? `https://api.openverse.org/v1/images/${encodeURIComponent(item.id)}/thumb/` : item.thumbnail;
    })(),
    pageUrl: item.foreign_landing_url || item.url || "",
    imageUrl: item.url || item.thumbnail || ""
  })).filter((item) => item.thumbnail && item.pageUrl);
}

async function searchCommons(query, limit) {
  const url = new URL(COMMONS_API);
  const params = {
    action: "query",
    generator: "search",
    gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: "6",
    gsrlimit: String(Math.min(8, limit)),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "900",
    iiextmetadatafilter: "LicenseShortName|Artist",
    format: "json",
    origin: "*"
  };
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const data = await fetchJson(url, { "Accept": "application/json" });
  const pages = Object.values(data.query?.pages || {});
  return pages.map((page) => {
    const info = page.imageinfo?.[0];
    if (!info?.thumburl) return null;
    const metadata = info.extmetadata || {};
    return {
      id: `commons-${page.pageid}`,
      title: cleanText(page.title?.replace(/^File:/, "") || "Imagen de Wikimedia Commons", 120),
      creator: htmlText(metadata.Artist?.value || "Autor no informado"),
      provider: "Wikimedia Commons",
      license: htmlText(metadata.LicenseShortName?.value || "Licencia no informada"),
      licenseUrl: metadata.LicenseUrl?.value || "",
      thumbnail: info.thumburl,
      pageUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title || "")}`,
      imageUrl: info.thumburl
    };
  }).filter(Boolean);
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método no permitido." });
  }

  const query = cleanText(req.query?.q || new URL(req.url, "https://topframe.local").searchParams.get("q"), 160);
  if (query.length < 2) return res.status(400).json({ error: "Escribí al menos dos caracteres para buscar." });

  const requestedLimit = Number(req.query?.limit || new URL(req.url, "https://topframe.local").searchParams.get("limit"));
  const limit = Number.isFinite(requestedLimit) ? Math.max(1, Math.min(16, Math.round(requestedLimit))) : 9;

  const [openverse, commons] = await Promise.allSettled([
    searchOpenverse(query, Math.ceil(limit / 2)),
    searchCommons(query, Math.ceil(limit / 2))
  ]);

  // Commons results already include resized thumbnails; prefer them to full-size originals.
  const results = [
    ...(commons.status === "fulfilled" ? commons.value : []),
    ...(openverse.status === "fulfilled" ? openverse.value : [])
  ];

  const unique = [];
  const seen = new Set();
  for (const item of results) {
    const key = item.pageUrl || item.thumbnail;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    unique.push(item);
  }

  res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=86400");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (!unique.length && openverse.status === "rejected" && commons.status === "rejected") {
    return res.status(502).json({ error: "Los proveedores de imágenes no respondieron. Probá de nuevo o usá Google Imágenes." });
  }

  return res.status(200).json({
    results: unique.slice(0, limit),
    providers: {
      openverse: openverse.status === "fulfilled",
      wikimedia: commons.status === "fulfilled"
    }
  });
}
