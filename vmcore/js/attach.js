// The page path of the WebAssembly core: fetches and compiles core.wasm once per Worker and attaches it to a runtime created with engine 'wasm' (host-bridge.js attachWasmEngine).
// Default (realThreads: false): unshared memory (vmcore/js/unshared.js), one Worker, green threads.
// Opt-in (realThreads: true): shared WebAssembly.Memory (SharedArrayBuffer) + parallel Worker pool (vmcore/js/real-threads.js), requiring COOP/COEP cross-origin isolation.
import { attachWasmEngine } from './host-bridge.js?v=832d855f5560';
import { unsharedCore } from './unshared.js?v=832d855f5560';
import { realThreadsSupport } from './real-threads.js?v=832d855f5560';

let rawBytes = null, compiledUnshared = null, compiledShared = null;
/** Adopts a core.wasm ArrayBuffer promise started earlier by the Worker bootstrap so core.wasm is fetched only once. */
export function primeCoreBytes(promise) { if (!rawBytes && promise) rawBytes = Promise.resolve(promise).catch(() => { rawBytes = null; return fetchBytes(); }); }
const fetchBytes = () => rawBytes ??= fetch(new URL('../core.wasm?v=832d855f5560', import.meta.url)).then(async response => {
  if (!response.ok) throw new Error(`vmcore: core.wasm could not be fetched (HTTP ${response.status})`);
  return response.arrayBuffer();
});
const compileUnshared = () => compiledUnshared ??= fetchBytes().then(bytes => WebAssembly.compile(unsharedCore(bytes)));
const compileShared = () => compiledShared ??= fetchBytes().then(bytes => WebAssembly.compile(bytes));

/** Fetches and compiles core.wasm ahead of the load (the Worker's warming, while the user picks an APK). A failure here is forgotten: attachCore fetches again and reports it. */
export function prepareCore() { return compileUnshared().then(() => true, () => { compiledUnshared = null; rawBytes = null; return false; }); }

export async function attachCore(runtime, options = {}) {
  if (options.realThreads === true) {
    const support = realThreadsSupport();
    if (!support.available) {
      runtime.realThreadsStatus = { requested: true, active: false, reason: support.reason, workers: 0, cpuCount: 1 };
      runtime.record?.(`REAL-THREADS unavailable (${support.reason}) — running with green threads in one Worker`);
      return attachWasmEngine(runtime, { ...options, module: await compileUnshared(), shared: false, realThreads: false });
    }
    try {
      return await attachWasmEngine(runtime, { ...options, module: await compileShared(), shared: true, realThreads: true });
    } catch (error) {
      const reason = String(error?.message ?? error);
      runtime.realThreadsStatus = { requested: true, active: false, reason, workers: 0, cpuCount: 1 };
      runtime.record?.(`REAL-THREADS failed to start (${reason}) — falling back to green threads in one Worker`);
      return attachWasmEngine(runtime, { ...options, module: await compileUnshared(), shared: false, realThreads: false });
    }
  }
  return attachWasmEngine(runtime, { module: await compileUnshared(), shared: false, ...options, realThreads: false });
}
