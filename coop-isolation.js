// Page-side COOP/COEP isolation helper for opt-in real multithreading (SharedArrayBuffer + parallel WebAssembly Workers).
// Off by default: nothing is registered unless the user turns the option on (or passes ?realThreads=1).
// Pure against an injectable `env` so it can be unit-tested in Node without a browser.
export const COOP_SW_URL = './coop-sw.js';
export const COOP_RELOAD_KEY = 'apkweb.coopReloadAttempt';

/** True when the page has COOP/COEP cross-origin isolation and exposes SharedArrayBuffer. */
export function isCrossOriginIsolated(env = globalThis) {
  return env?.crossOriginIsolated === true && typeof env?.SharedArrayBuffer === 'function';
}

/** Reports whether COOP/COEP isolation is already active or can be enabled via the same-origin Service Worker. */
export function coopSupport(env = globalThis) {
  if (isCrossOriginIsolated(env)) return { isolated: true, sharedArrayBuffer: true, canEnable: true, via: 'active', reason: null };
  if (env?.isSecureContext === false) return { isolated: false, sharedArrayBuffer: false, canEnable: false, via: 'none', reason: 'COOP/COEP requires a secure context (HTTPS or localhost)' };
  if (!env?.navigator?.serviceWorker) return { isolated: false, sharedArrayBuffer: false, canEnable: false, via: 'none', reason: 'Service Workers are not available in this context to apply COOP/COEP headers' };
  return { isolated: false, sharedArrayBuffer: typeof env?.SharedArrayBuffer === 'function', canEnable: true, via: 'service-worker', reason: null };
}

function readGuard(env) { try { return env?.sessionStorage?.getItem?.(COOP_RELOAD_KEY) ?? null; } catch { return null; } }
function writeGuard(env, value) { try { if (value === null) env?.sessionStorage?.removeItem?.(COOP_RELOAD_KEY); else env?.sessionStorage?.setItem?.(COOP_RELOAD_KEY, value); } catch { /* storage blocked */ } }

/** Clears the one-shot reload guard once isolation is active. */
export function clearCoopReloadGuard(env = globalThis) { writeGuard(env, null); }

/** Finds our coop-sw.js Service Worker registration if present. */
export async function findCoopRegistration(env = globalThis) {
  const sw = env?.navigator?.serviceWorker;
  if (!sw || typeof sw.getRegistrations !== 'function') return null;
  try {
    const list = await sw.getRegistrations();
    return list.find(reg => {
      const script = reg?.active?.scriptURL || reg?.waiting?.scriptURL || reg?.installing?.scriptURL || '';
      return /(?:^|\/)coop-sw\.js(?:[?#]|$)/.test(script);
    }) ?? null;
  } catch { return null; }
}

/** Waits until a newly registered Service Worker becomes activated (bounded timeout so a broken SW never hangs the UI). */
function waitForActivation(registration, timeoutMs = 4000) {
  if (registration?.active && !registration.installing && !registration.waiting) return Promise.resolve();
  const worker = registration?.installing ?? registration?.waiting;
  if (!worker || typeof worker.addEventListener !== 'function') return Promise.resolve();
  return new Promise(resolve => {
    let done = false;
    const finish = () => { if (!done) { done = true; clearTimeout(timer); resolve(); } };
    const timer = setTimeout(finish, timeoutMs);
    const check = () => { if (worker.state === 'activated' || worker.state === 'redundant') finish(); };
    worker.addEventListener('statechange', check);
    check();
  });
}

/**
 * Ensures COOP/COEP cross-origin isolation is active:
 *  - already isolated -> { status: 'isolated', isolated: true, reason: null }
 *  - can enable via SW -> registers coop-sw.js, waits for activation, reloads once (guarded against loops) -> { status: 'reloading', isolated: false, reason: null }
 *  - unavailable or reload failed -> { status: 'unavailable' | 'reload-failed', isolated: false, reason }
 */
export async function ensureCoopIsolation({ swUrl = COOP_SW_URL, reload = null, env = globalThis } = {}) {
  if (isCrossOriginIsolated(env)) {
    clearCoopReloadGuard(env);
    return { status: 'isolated', isolated: true, reason: null };
  }
  const support = coopSupport(env);
  if (!support.canEnable) return { status: 'unavailable', isolated: false, reason: support.reason };
  if (readGuard(env) === '1') {
    clearCoopReloadGuard(env);
    return { status: 'reload-failed', isolated: false, reason: 'the COOP/COEP Service Worker registered, but the page did not become cross-origin isolated after reloading (serve with COOP/COEP headers or check browser settings)' };
  }
  try {
    const registration = await env.navigator.serviceWorker.register(swUrl, { scope: './' });
    await waitForActivation(registration);
    writeGuard(env, '1');
    const doReload = reload ?? (() => env.location?.reload?.());
    doReload();
    return { status: 'reloading', isolated: false, reason: null };
  } catch (error) {
    return { status: 'unavailable', isolated: false, reason: `could not register the COOP/COEP Service Worker: ${String(error?.message ?? error)}` };
  }
}

/**
 * Unregisters our COOP/COEP Service Worker when the user disables real multithreading and reloads if it was active.
 * If the server itself sent COOP/COEP headers (no coop-sw.js registered), does nothing and avoids an unnecessary reload.
 */
export async function disableCoopIsolation({ reload = null, env = globalThis } = {}) {
  clearCoopReloadGuard(env);
  const registration = await findCoopRegistration(env);
  if (!registration) return { status: 'noop', unregistered: false };
  try { await registration.unregister(); } catch { /* best effort */ }
  const doReload = reload ?? (() => env.location?.reload?.());
  doReload();
  return { status: 'reloading', unregistered: true };
}
