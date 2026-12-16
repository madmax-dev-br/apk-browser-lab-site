const prefetched = new Map(), queue = [];
self.onmessage = event => { queue.push(event); };
const start = rel => { const url = new URL(rel, import.meta.url).href; const p = fetch(url); p.catch(() => {}); prefetched.set(url, p); return p; };
self.__apkBootstrapFetch = (input, init) => {
  if (!init) {
    try {
      const key = new URL(input instanceof Request ? input.url : String(input), import.meta.url).href;
      const hit = prefetched.get(key);
      if (hit) { prefetched.delete(key); return hit; }
    } catch {}
  }
  return fetch(input, init);
};
const ready = import('./apk-worker.js?v=2c2fcd735e78');
const coreResp = fetch(new URL('../vmcore/core.wasm?v=2c2fcd735e78', import.meta.url).href);
self.__apkBootstrapCoreWasm = coreResp.then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); });
self.__apkBootstrapCoreWasm.catch(() => {});
for (const rel of ["../framework-aosp/framework.dex?v=2c2fcd735e78","../framework-aosp/runtime-provenance.json?v=2c2fcd735e78","../vendor/canvaskit/0.42.0/provenance.json","../vendor/canvaskit/0.42.0/canvaskit.wasm","../vendor/canvaskit/0.42.0/canvaskit.mjs","../vendor/canvaskit/0.42.0/Roboto-Regular.ttf","../framework-resources/framework-resources.json.gz?v=2c2fcd735e78","../framework-resources/provenance.json?v=2c2fcd735e78","../framework-resources/framework-xml-index.json?v=2c2fcd735e78","../framework-resources/framework-xml.bin.gz?v=2c2fcd735e78","../framework-resources/framework-ninepatch.json.gz","../framework-aosp/native-config/resource-config.wasm?v=2c2fcd735e78","../framework-aosp/native-config/provenance.json?v=2c2fcd735e78","../framework-aosp/profiles/layouts/framework.dex?v=2c2fcd735e78","../framework-aosp/profiles/layouts/runtime-provenance.json?v=2c2fcd735e78","../vendor/native-libs/wasm32/provenance.json?v=2c2fcd735e78"]) start(rel);
ready.then(() => { const pending = queue.splice(0); for (const event of pending) self.onmessage?.(event); });
