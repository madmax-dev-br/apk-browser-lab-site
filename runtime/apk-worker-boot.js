const queue = [];
self.onmessage = event => { queue.push(event); };
self.__apkDataCache = new Map();
const ready = import('./apk-worker.js?v=b8d1e5be8dd1');
try {
  if (typeof Worker === "function" && typeof DecompressionStream === "function") {
    const n = Math.max(1, Math.min(4, (Number(navigator?.hardwareConcurrency) || 2) - 1));
    const wUrl = new URL('./zip-inflate-worker-bundle.js?v=b8d1e5be8dd1', import.meta.url);
    self.__apkBootInflateWorkers = Array.from({ length: n }, () => new Worker(wUrl, { type: "module", name: "apk-zip-inflate" }));
  }
} catch {}
const simdTcOk = (() => { try { return typeof WebAssembly?.validate === "function" && WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,10,28,2,23,0,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,26,18,1,11,2,0,11])); } catch { return false; } })();
const coreUnsharedUrl = new URL((simdTcOk ? '../vmcore/core-tc-unshared.wasm' : '../vmcore/core-unshared.wasm') + '?v=b8d1e5be8dd1', import.meta.url).href;
self.__apkBootstrapCoreVariant = simdTcOk ? "simd-tc" : "base";
const coreUnsharedResp = fetch(coreUnsharedUrl);
self.__apkBootstrapCoreCompiled = (typeof WebAssembly.compileStreaming === "function"
  ? WebAssembly.compileStreaming(coreUnsharedResp)
  : coreUnsharedResp.then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); }).then(b => WebAssembly.compile(b))
);
self.__apkBootstrapCoreCompiled.catch(() => {});
ready.then(() => {
  const pending = queue.splice(0); for (const event of pending) self.onmessage?.(event);
  for (const d of ['./data/framework-constants.json?v=b8d1e5be8dd1', './data/hidden-member-tables.json?v=b8d1e5be8dd1']) {
    const u = new URL(d, import.meta.url).href;
    fetch(u, { priority: "low" }).then(r => r.ok ? r.json() : null).then(j => { if (j) self.__apkDataCache.set(u, j); }).catch(() => {});
  }
});
