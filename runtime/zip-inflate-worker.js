// Helper Worker of src/zip-inflate-pool.js: expands one deflated APK entry at a time (the same inflateEntry and crc32 as APKArchive, src/zip-entry.js) and sends the bytes back
// transferred, with their CRC-32. It checks nothing itself: the VM Worker compares size and CRC with the entry's central-directory record and, on any error here, expands the
// entry again on its own thread, so every failure has the message it always had.
import { crc32, inflateEntryWithCrc, warmCrc32, contentSum } from './zip-entry.js?v=832d855f5560';

let loadImageModule = null;
// Started with the page, idle until an APK arrives: defer the first warmCrc32 round slightly so an immediately queued DEX job starts right away instead of blocking on warm-up.
let busyWork = false;
setTimeout(async () => { for (let round = 0; round < 3 && !busyWork; round++) { warmCrc32(); if (!busyWork) await new Promise(resolve => setTimeout(resolve, 100)); } }, 25);
self.onmessage = async ({ data }) => {
  busyWork = true;
  const { id, compressed, name, size, limit } = data ?? {};
  // gzip expansion + optional SHA-256 on this helper thread (keeps framework-resources.json.gz off the VM Worker thread during load/prewarm)
  if (data?.op === 'gunzip') {
    try {
      const compressedBytes = new Uint8Array(data.bytes), max = data.limit ?? (64 * 1024 * 1024);
      const compressedShaPromise = data.compressedDigest ? crypto.subtle.digest('SHA-256', compressedBytes).then(buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')) : null;
      const reader = new ReadableStream({ start(c) { c.enqueue(compressedBytes); c.close(); } }).pipeThrough(new DecompressionStream('gzip')).getReader();
      const chunks = []; let total = 0;
      while (true) {
        const { value, done } = await reader.read(); if (done) break;
        total += value.byteLength;
        if (total > max) { await reader.cancel(); throw new Error(`${data.label ?? 'gzip'} exceeds limit`); }
        chunks.push(value);
      }
      const out = new Uint8Array(total); let at = 0;
      for (const chunk of chunks) { out.set(chunk, at); at += chunk.byteLength; }
      const sha256 = data.digest ? [...new Uint8Array(await crypto.subtle.digest('SHA-256', out))].map(b => b.toString(16).padStart(2, '0')).join('') : null;
      const compressedSha256 = compressedShaPromise ? await compressedShaPromise : null;
      self.postMessage({ id, bytes: out, sha256, compressedSha256 }, [out.buffer]);
    } catch (error) { self.postMessage({ id, error: String(error?.message ?? error) }); }
    return;
  }
  // a piece of a load image's source hash (src/load-image.js treeHash), or a whole APK for PackageManager.requestChecksums: its digest (SHA-256 unless `algorithm` names another), computed on this thread
  if (data?.op === 'sha256') {
    try { const digest = await crypto.subtle.digest(data.algorithm ?? 'SHA-256', data.bytes); self.postMessage({ id, digest }, [digest]); }
    catch (error) { self.postMessage({ id, error: String(error?.message ?? error) }); }
    return;
  }
  // a piece of a stored APK entry whose CRC-32 the VM Worker checks (src/zip-inflate-pool.js crc32): its CRC, computed on this thread
  if (data?.op === 'crc32') {
    try { self.postMessage({ id, crc: crc32(data.bytes) }); }
    catch (error) { self.postMessage({ id, error: String(error?.message ?? error) }); }
    return;
  }
  // one file of a load image (src/load-image.js): read here from the origin private file system, its checksum taken, the bytes sent back transferred. The VM Worker compares the
  // checksum and the length with the image's header; an error names its kind (NotFoundError: the file is missing)
  if (data?.op === 'image-file') {
    try { const { readImageFileHere } = loadImageModule ??= await import('./load-image.js?v=832d855f5560'); const at = performance.now(), bytes = await readImageFileHere(data), sum = contentSum(bytes); self.postMessage({ id, bytes, sum, ms: performance.now() - at }, [bytes.buffer]); }
    catch (error) { self.postMessage({ id, error: `${error?.name ?? 'Error'}: ${String(error?.message ?? error)}` }); }
    return;
  }
  try {
    const { bytes, crc } = await inflateEntryWithCrc(new Uint8Array(compressed), { name, size, limit });
    self.postMessage({ id, bytes, crc }, [bytes.buffer]);
  } catch (error) { self.postMessage({ id, error: String(error?.message ?? error) }); }
};
