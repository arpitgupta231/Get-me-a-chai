const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

function ftypBrand(buf, brand) {
  return buf.slice(4, 12).toString("latin1") === `ftyp${brand}`;
}

export function bufferContentType(buf) {
  if (!buf || !buf.length) return null;

  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return "image/png";
  }

  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }

  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) {
    return "image/gif";
  }

  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return "image/webp";
  }

  if (ftypBrand(buf, "avif") || ftypBrand(buf, "avis")) {
    return "image/avif";
  }

  return null;
}

export function toBuffer(value) {
  if (!value) return null;
  if (Buffer.isBuffer(value)) return value;
  if (ArrayBuffer.isView(value)) {
    return Buffer.from(value.buffer, value.byteOffset, value.byteLength);
  }
  if (value.buffer && ArrayBuffer.isView(value.buffer)) {
    return Buffer.from(value.buffer);
  }
  return Buffer.from(value);
}

export async function fetchImageBuffer(url) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) return null;

    const buf = Buffer.from(await res.arrayBuffer());
    if (!buf.length || buf.length > MAX_IMAGE_BYTES) return null;
    if (!bufferContentType(buf)) return null;

    return buf;
  } catch {
    return null;
  }
}