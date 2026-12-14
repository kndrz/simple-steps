/**
 * Size budgets for lesson media.
 * A lesson page must stay light on an old phone with a slow connection.
 */
export const IMAGE_BUDGET = 120 * 1024; // bytes per picture (WebP/AVIF/PNG/JPEG/SVG, posters too)
export const VIDEO_BUDGET = 2 * 1024 * 1024; // bytes per 30 seconds of video
export const IMAGE_EXT = /\.(webp|avif|png|jpe?g|gif|svg)$/i;
export const VIDEO_EXT = /\.(mp4|webm)$/i;

/** Seconds of an MP4 file (from the "mvhd" box), or undefined. */
export function mp4Duration(buf) {
  const at = buf.indexOf('mvhd', 0, 'latin1');
  if (at < 0) return undefined;
  const version = buf[at + 4];
  const body = at + 8; // after "mvhd" + version/flags
  if (version === 1) {
    if (body + 28 > buf.length) return undefined;
    const timescale = buf.readUInt32BE(body + 16);
    const duration = Number(buf.readBigUInt64BE(body + 20));
    return timescale ? duration / timescale : undefined;
  }
  if (body + 16 > buf.length) return undefined;
  const timescale = buf.readUInt32BE(body + 8);
  const duration = buf.readUInt32BE(body + 12);
  return timescale ? duration / timescale : undefined;
}

/** Seconds of a WebM/Matroska file (Segment > Info > Duration), or undefined. */
export function webmDuration(buf) {
  let scale = 1_000_000; // TimecodeScale default: 1 ms
  const ts = indexOfId(buf, [0x2a, 0xd7, 0xb1]);
  if (ts >= 0) {
    const len = buf[ts + 3] & 0x7f; // 1-byte size vint (0x8n)
    if (len >= 1 && len <= 8) scale = Number(buf.readUIntBE(ts + 4, Math.min(len, 6)));
  }
  const d = indexOfId(buf, [0x44, 0x89]);
  if (d < 0) return undefined;
  const size = buf[d + 2];
  if (size === 0x84) return (buf.readFloatBE(d + 3) * scale) / 1e9;
  if (size === 0x88) return (buf.readDoubleBE(d + 3) * scale) / 1e9;
  return undefined;
}

function indexOfId(buf, id) {
  return buf.indexOf(Buffer.from(id));
}

/**
 * Problems with one media file, as text (empty = within budget).
 * @param {string} name  path for the message
 * @param {Buffer} buf   file contents
 */
export function budgetProblems(name, buf) {
  const kb = (n) => `${Math.round(n / 1024)} KB`;
  if (IMAGE_EXT.test(name)) {
    return buf.length > IMAGE_BUDGET ? [`${name}: ${kb(buf.length)}, pictures may have at most ${kb(IMAGE_BUDGET)}`] : [];
  }
  if (VIDEO_EXT.test(name)) {
    const seconds = /\.mp4$/i.test(name) ? mp4Duration(buf) : webmDuration(buf);
    const limit = VIDEO_BUDGET * Math.max(1, (seconds ?? 30) / 30);
    return buf.length > limit
      ? [`${name}: ${kb(buf.length)} for ${seconds ? `${seconds.toFixed(1)} s` : 'unknown length'}, at most ${kb(limit)} (2 MB per 30 s)`]
      : [];
  }
  return [];
}
