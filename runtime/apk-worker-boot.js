const queue = [];
self.onmessage = event => { queue.push(event); };
self.__apkDataCache = new Map();
const ready = import('./apk-worker.js?v=a57fbd9b203c');
try {
  if (typeof Worker === "function" && typeof DecompressionStream === "function") {
    const n = Math.max(1, Math.min(4, (Number(navigator?.hardwareConcurrency) || 2) - 1));
    const wUrl = new URL('./zip-inflate-worker-bundle.js?v=a57fbd9b203c', import.meta.url);
    self.__apkBootInflateWorkers = Array.from({ length: n }, () => new Worker(wUrl, { type: "module", name: "apk-zip-inflate" }));
  }
} catch {}
const coreResp = fetch(new URL('../vmcore/core.wasm?v=a57fbd9b203c', import.meta.url).href);
self.__apkBootstrapCoreWasm = coreResp.then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); });
self.__apkBootstrapCoreWasm.catch(() => {});
self.__apkBootstrapCoreCompiled = self.__apkBootstrapCoreWasm.then(buf => {
  const b = new Uint8Array(buf.slice(0)), n = [3,0x65,0x6e,0x76,6,0x6d,0x65,0x6d,0x6f,0x72,0x79];
  let at = -1; for (let i = 0; i + 13 <= b.length && at < 0; i++) { let j = 0; while (j < 11 && b[i + j] === n[j]) j++; if (j === 11) at = i; }
  if (at < 0 || b[at + 11] !== 2 || b[at + 12] !== 3) throw new Error("unshared patch mismatch");
  b[at + 12] = 1; return WebAssembly.compile(b);
});
self.__apkBootstrapCoreCompiled.catch(() => {});
ready.then(() => {
  const pending = queue.splice(0); for (const event of pending) self.onmessage?.(event);
  for (const d of ['./data/framework-constants.json?v=a57fbd9b203c', './data/hidden-member-tables.json?v=a57fbd9b203c']) {
    const u = new URL(d, import.meta.url).href;
    fetch(u, { priority: "low" }).then(r => r.ok ? r.json() : null).then(j => { if (j) self.__apkDataCache.set(u, j); }).catch(() => {});
  }
});
