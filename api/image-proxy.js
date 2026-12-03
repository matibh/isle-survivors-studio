const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

function isAllowed(url) {
  if (url.protocol !== "https:") return false;
  const googleThumbnailHosts = new Set([
    "encrypted-tbn0.gstatic.com",
    "encrypted-tbn1.gstatic.com",
    "encrypted-tbn2.gstatic.com",
    "encrypted-tbn3.gstatic.com"
  ]);
  if (googleThumbnailHosts.has(url.hostname) && url.pathname.startsWith("/images")) return true;
  if (url.hostname === "api.openverse.org") {
    return /^\/v1\/images\/[a-f0-9-]+\/thumb\/?$/i.test(url.pathname);
  }
  if (url.hostname === "upload.wikimedia.org") {
    return url.pathname.startsWith("/wikipedia/commons/");
  }
  if (url.hostname === "thumb.wikimedia.org") {
    return url.pathname.startsWith("/wikipedia/commons/thumb/");
  }
  return false;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Método no permitido." });
  }

  let target;
  try {
    target = new URL(req.query?.url || new URL(req.url, "https://topframe.local").searchParams.get("url"));
  } catch {
    return res.status(400).json({ error: "URL de imagen inválida." });
  }

  if (!isAllowed(target)) return res.status(403).json({ error: "Fuente de imagen no permitida." });

  try {
    const upstream = await fetch(target, {
      redirect: "follow",
      headers: { "User-Agent": "TopFrameStudio/0.1 (image preview)" },
      signal: AbortSignal.timeout(9000)
    });

    const finalUrl = new URL(upstream.url || target.href);
    if (!upstream.ok || !isAllowed(finalUrl)) return res.status(502).json({ error: "No se pudo obtener la imagen." });

    const contentType = upstream.headers.get("content-type") || "";
    if (!contentType.toLowerCase().startsWith("image/")) return res.status(415).json({ error: "El recurso no es una imagen." });

    const declaredSize = Number(upstream.headers.get("content-length") || 0);
    if (declaredSize > MAX_IMAGE_BYTES) return res.status(413).json({ error: "La imagen supera el tamaño permitido." });

    if (!upstream.body) return res.status(502).json({ error: "El proveedor no devolvió contenido de imagen." });

    const reader = upstream.body.getReader();
    const chunks = [];
    let totalBytes = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_IMAGE_BYTES) {
        await reader.cancel();
        return res.status(413).json({ error: "La imagen supera el límite de 4 MB. Elegí una miniatura más pequeña." });
      }
      chunks.push(Buffer.from(value));
    }

    if (!totalBytes) return res.status(502).json({ error: "El proveedor devolvió una imagen vacía." });
    const bytes = Buffer.concat(chunks, totalBytes);

    res.setHeader("Content-Type", contentType);
    res.setHeader("Content-Length", String(bytes.length));
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    res.setHeader("X-Content-Type-Options", "nosniff");
    return res.status(200).send(bytes);
  } catch (error) {
    console.error("Image proxy failed:", error);
    return res.status(502).json({ error: "No se pudo descargar la imagen." });
  }
}
