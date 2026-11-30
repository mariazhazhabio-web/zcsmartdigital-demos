// Adds byte-range support (206 Partial Content) for video files, which Workers Static Assets
// does not provide on its own. Safari/iPhone need it to play MP4s, and every browser needs it to seek.
// Runs only for the paths listed in run_worker_first; every other request is served directly as a static asset.
export default {
  async fetch(request, env) {
    const range = request.headers.get('Range');
    // Fetch the full asset without the Range header.
    const assetReq = new Request(request.url, { method: 'GET', headers: { Accept: request.headers.get('Accept') || '*/*' } });
    const res = await env.ASSETS.fetch(assetReq);
    if (!res.ok) return res;
    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers });
    if (!range) return new Response(res.body, { status: 200, headers });

    const buf = await res.arrayBuffer();
    const size = buf.byteLength;
    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!m || (m[1] === '' && m[2] === '')) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    let start, end;
    if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; }      // suffix range: last N bytes
    else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(buf.slice(start, end + 1), { status: 206, headers });
  },
};
