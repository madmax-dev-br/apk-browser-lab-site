// The lab's virtual device as an adb device of this computer, through the APK Lab Relay (0.8.0 and later, started with --platform android): the relay listens on an emulator
// port, speaks the ADB protocol to the adb server and Android Studio, and hands each command to this page over one WebSocket, ws://127.0.0.1:<relay port>/adb. The protocol of
// that channel (version 1) is described at the top of apk-lab-relay's src/adb.cjs; in short, text messages are JSON and binary messages are [kind u8][id u32 BE][bytes] (kind 1:
// stdin or the bytes of a file being written, relay -> lab; kind 2: stdout or the bytes of a file being read, kind 3: stderr, lab -> relay).
//
// The page connects by itself (no click, no setting): while a relay whose GET /hello lists the feature "adb" answers on the relay's address (the one the Proxy uses: 127.0.0.1:8787,
// or the loopback address typed in the Proxy field), the channel is open; when the relay is not there, or has no "adb", nothing is opened and the page looks again later with a
// growing pause (MCP_RETRY_STEPS, as the MCP link does), without writing to the console. When another tab takes the device over ({"t":"replaced"}), this page stops until it is
// reloaded, so two tabs never fight over it.
//
// Every command runs in the page's own adb interpreter (src/adb-commands.js runShell: the device shell line as adbd receives it, never split again into adb words), and every file
// operation in its file view (adb push / pull / install). What the lab does not have fails by name (exit status 127, "not implemented in APK Web Lab: …"), never as something else.
// Nothing here talks to anything but the relay on this computer. DOM-free and VM-free, no process.*: testable in Node.
import { MCP_RETRY_STEPS } from './mcp-link.js?v=dfa69583113a';
import { probeRelay, RELAY_AUTO_BASE } from './relay-detect.js?v=dfa69583113a';

export const ADB_CHANNEL_VERSION = 1;
export const KIND_IN = 1, KIND_OUT = 2, KIND_ERR = 3;
const CHUNK = 64 * 1024, HIGH_WATER = 4 * 1024 * 1024, READY_MS = 8000;
/** How long the channel stays closed when the device's properties change: longer than the relay's grace (8 s), so adb sees the device leave and come back and Android Studio
 *  reads its properties (the ABIs) again. */
export const REANNOUNCE_MS = 9500;
const ANNOUNCED = /^ro\.(product\.cpu\.|build\.version\.(sdk|release)$|build\.fingerprint$|build\.characteristics$)/;
const announced = props => JSON.stringify(Object.entries(props ?? {}).filter(([key]) => ANNOUNCED.test(key)).sort(([a], [b]) => a < b ? -1 : 1));
const LOOPBACK = new Set(['127.0.0.1', 'localhost', '[::1]']);

/** The relay's base address for the adb channel: the loopback address typed in the Proxy field (its scheme, host and port), else the relay found by itself (127.0.0.1:8787). */
export function relayAdbBase(proxyField) {
  const typed = String(proxyField ?? '').trim();
  if (typed) { try { const url = new URL(typed.replace('{url}', 'x')); if ((url.protocol === 'http:' || url.protocol === 'https:') && LOOPBACK.has(url.hostname)) return url.origin; } catch { /* not an address */ } }
  return RELAY_AUTO_BASE;
}
/** http://127.0.0.1:8787 -> ws://127.0.0.1:8787/adb */
export const adbChannelUrl = base => `${String(base).replace(/^http/, 'ws').replace(/\/+$/, '')}/adb`;

/** The emulator console commands (adb emu …, Android Studio's extended controls) the lab has a Control for. controls: { setLocation(lat, lon), settings(), setSettings(patch) }. -> { ok, text } */
export async function consoleCommand(command, controls) {
  const words = String(command ?? '').trim().split(/\s+/).filter(Boolean), [head = '', sub = ''] = words.map(word => word.toLowerCase());
  const missing = what => ({ ok: false, text: `not implemented in APK Web Lab: ${what}` });
  if (head === 'geo' && sub === 'fix') {
    const lon = Number(words[2]), lat = Number(words[3]);
    if (!Number.isFinite(lon) || !Number.isFinite(lat) || lon < -180 || lon > 180 || lat < -90 || lat > 90) return { ok: false, text: 'geo fix <longitude> <latitude>: longitude -180..180, latitude -90..90' };
    if (typeof controls.setLocation !== 'function') return missing('geo fix');
    await controls.setLocation(lat, lon); return { ok: true, text: '' };
  }
  if (head === 'rotate' && words.length === 1) { const settings = await controls.settings(); await controls.setSettings({ orientation: settings.orientation === 'landscape' ? 'portrait' : 'landscape' }); return { ok: true, text: '' }; }
  if (head === 'power') {
    const settings = await controls.settings(), battery = settings.battery ?? { level: 100, charging: true };
    if (sub === 'capacity') { const level = Number(words[2]); if (!/^\d+$/.test(words[2] ?? '') || level > 100) return { ok: false, text: 'power capacity <0..100>' }; await controls.setSettings({ battery: { ...battery, level } }); return { ok: true, text: '' }; }
    if (sub === 'ac') { const value = String(words[2] ?? '').toLowerCase(); if (value !== 'on' && value !== 'off') return { ok: false, text: 'power ac on|off' }; await controls.setSettings({ battery: { ...battery, charging: value === 'on' } }); return { ok: true, text: '' }; }
    if (sub === 'display') return { ok: true, text: `AC: ${battery.charging ? 'online' : 'offline'}\nstatus: ${battery.charging ? (battery.level >= 100 ? 'Full' : 'Charging') : 'Discharging'}\nhealth: Good\npresent: true\ncapacity: ${battery.level}` };
    return missing(`power ${sub}`.trim());
  }
  if (head === 'sms') return missing(`sms ${sub}`.trim() + ' (the virtual device has no telephony to deliver it to)');
  if (head === 'network') return missing(`network ${sub}`.trim() + ' (the lab\'s network setting is Controls › Network › Connectivity; adb shell svc wifi|data or cmd connectivity airplane-mode change it)');
  return missing(words.join(' ') || '(empty command)');
}

/** The framebuffer: service's answer (version 1): 13 little-endian u32 (version, bpp, size, width, height, then offset and length of red, blue, green, alpha) and the RGBA pixels. */
export function framebufferBytes({ width, height, rgba }) {
  const size = width * height * 4, out = new Uint8Array(52 + size), view = new DataView(out.buffer);
  [1, 32, size, width, height, 0, 8, 16, 8, 8, 8, 24, 8].forEach((value, index) => view.setUint32(index * 4, value, true));
  out.set(rgba.subarray(0, size), 52); return out;
}

/** The services adb opens that the lab has nothing behind: refused with what they are for. */
function refusal(service) {
  if (service === 'track-jdwp' || service.startsWith('jdwp:')) return 'not implemented in APK Web Lab: JDWP (the lab has no Java debugger port; its debugger is the page\'s Code tool)';
  if (service === 'track-app' || service === 'track-app:') return 'not implemented in APK Web Lab: track-app (no process list for Android Studio)';
  if (/^(tcp|local|localabstract|localreserved|localfilesystem|dev):/.test(service)) return `not implemented in APK Web Lab: ${service.split(':')[0]}: (adb forward: the app talks to the network through the browser, there is no port to forward)`;
  if (service.startsWith('reverse:')) return 'not implemented in APK Web Lab: adb reverse (to point an app host at a local server, use Controls › Network host redirects)';
  if (service.startsWith('remount')) return 'not implemented in APK Web Lab: remount (a production image: /system is read-only)';
  if (service.startsWith('abb')) return 'not implemented in APK Web Lab: abb (the device does not announce it: adb uses shell and push)';
  if (service.startsWith('reboot')) return 'not implemented in APK Web Lab: reboot (reload the page to restart the device)';
  return `not implemented in APK Web Lab: ${service.slice(0, 120)}`;
}

/**
 * The adb channel of the page. Options:
 *   adb: the interpreter (src/adb-commands.js createAdb(...)): runShell, files, setBridge
 *   props(): the device's properties for the relay's banner (ro.build.*, ro.product.cpu.abi …)
 *   controls: { settings, setSettings, setLocation } for the console; framebuffer(): { width, height, rgba } | null
 *   trace(line): one line of the execution log per command; onState({ state, serial, name, message }), state: 'off' | 'connecting' | 'connected' | 'replaced' | 'error'
 *   base(): the relay's address now; allowed(): whether the page may reach this computer now (no browser prompt); visible(): no look while the page is hidden
 *   probe(base) -> { found, features }; create(url) -> WebSocket; timers
 * Returns { watch(), nudge(), stop(), get state }.
 */
export function createRelayAdb({ adb, props = async () => ({}), controls = {}, framebuffer = null, trace = () => {}, onState = () => {}, base = () => RELAY_AUTO_BASE, allowed = async () => true,
  visible = () => globalThis.document?.visibilityState !== 'hidden', probe = at => probeRelay({ base: at }), create = url => new globalThis.WebSocket(url),
  timers = { setTimeout: (fn, ms) => globalThis.setTimeout(fn, ms), clearTimeout: id => globalThis.clearTimeout(id) }, reannounceMs = REANNOUNCE_MS }) {
  const S = { state: 'off', serial: null, name: null, message: '', socket: null, watching: false, timer: null, attempt: 0, looking: null, replaced: false, readyTimer: null, sent: null, pauseMs: 0 };
  const streams = new Map(), writes = new Map(), encoder = new TextEncoder();
  const emit = (state, extra = {}) => { Object.assign(S, { state, message: '', ...extra }); try { onState({ state: S.state, serial: S.serial, name: S.name, message: S.message }); } catch { /* the page's listener */ } };

  // ---- looking for the relay ----
  function schedule(fast = false) {
    if (S.timer !== null) { timers.clearTimeout(S.timer); S.timer = null; }
    if (!S.watching || S.socket || S.replaced) return;
    const pause = fast ? MCP_RETRY_STEPS[0] : MCP_RETRY_STEPS[Math.min(S.attempt, MCP_RETRY_STEPS.length - 1)];
    S.attempt++; S.timer = timers.setTimeout(() => { S.timer = null; look(); }, pause);
  }
  function look() {
    if (S.socket || S.looking || S.replaced || !S.watching) return S.looking;
    if (!visible()) { schedule(); return null; }
    S.looking = (async () => {
      const at = base();
      if (!(await allowed().catch(() => false))) { schedule(); return; }
      const found = await probe(at).catch(() => ({ found: false }));
      if (!S.watching || S.socket || S.replaced) return;
      if (found?.found && (found.features ?? []).includes('adb')) { open(at); return; }
      if (S.state !== 'off') emit('off', { serial: null, name: null }); schedule();
    })().finally(() => { S.looking = null; });
    return S.looking;
  }

  // ---- the channel ----
  function open(at) {
    let socket; try { socket = create(adbChannelUrl(at)); } catch { schedule(); return; }
    S.socket = socket; socket.binaryType = 'arraybuffer'; emit('connecting', { message: at });
    const say = value => { if (S.socket === socket && socket.readyState === 1) socket.send(JSON.stringify(value)); };
    socket.onopen = async () => {
      let device = {}; try { device = (await props()) ?? {}; } catch { device = {}; }
      S.sent = announced(device);
      say({ t: 'hello', v: ADB_CHANNEL_VERSION, props: device });
      S.readyTimer = timers.setTimeout(() => { if (S.socket === socket && S.state !== 'connected') { try { socket.close(); } catch { /* closing */ } } }, READY_MS);
    };
    socket.onmessage = event => { if (S.socket !== socket) return; if (typeof event.data === 'string') { let message; try { message = JSON.parse(event.data); } catch { return; } onMessage(message, say); } else onBytes(new Uint8Array(event.data)); };
    socket.onerror = () => {};
    socket.onclose = () => {
      if (S.socket !== socket) return;
      S.socket = null; if (S.readyTimer !== null) { timers.clearTimeout(S.readyTimer); S.readyTimer = null; }
      for (const stream of streams.values()) stream.cancel(); streams.clear(); writes.clear(); adb.setBridge?.(null);
      if (S.replaced) { emit('replaced', { message: 'Another lab tab took over the adb device. Reload this page to take it back.' }); return; }
      const was = S.state; emit('off', { serial: null, name: null }); S.attempt = 0;
      if (S.pauseMs) { const pause = S.pauseMs; S.pauseMs = 0; if (S.timer !== null) timers.clearTimeout(S.timer); S.timer = timers.setTimeout(() => { S.timer = null; look(); }, pause); return; }
      schedule(was === 'connected');
    };
  }
  function onMessage(message, say) {
    switch (message?.t) {
      case 'ready':
        if (S.readyTimer !== null) { timers.clearTimeout(S.readyTimer); S.readyTimer = null; }
        S.attempt = 0; adb.setBridge?.({ serial: message.serial, props: message.props ?? {} });
        trace(`adb: the device is ${message.name ?? 'APK-LAB'} (${message.serial}) for adb on this computer, through the relay (127.0.0.1:${message.adbPort})`);
        emit('connected', { serial: String(message.serial ?? ''), name: String(message.name ?? 'APK-LAB') }); return;
      case 'replaced': S.replaced = true; S.watching = false; trace('adb: another lab tab took over the adb device; this page stopped answering adb'); try { S.socket?.close(); } catch { /* closing */ } return;
      case 'error': emit('error', { message: String(message.message ?? message.code ?? 'the relay could not open the device') }); trace(`adb: the relay could not list the device: ${message.message ?? message.code}`); return;
      case 'open': return openStream(message, say);
      case 'eof': streams.get(message.id)?.eof(); return;
      case 'close': { const stream = streams.get(message.id); if (stream) { streams.delete(message.id); stream.cancel(); } return; }
      case 'window': return;
      case 'file': return fileRequest(message, say);
      case 'console': return consoleRequest(message, say);
      default: return;
    }
  }
  function onBytes(data) {
    if (data.length < 5) return;
    const kind = data[0], id = new DataView(data.buffer, data.byteOffset, data.byteLength).getUint32(1), body = data.subarray(5);
    if (kind !== KIND_IN) return;
    const write = writes.get(id); if (write) { write.chunks.push(body.slice()); write.got += body.length; if (write.got >= write.size) write.done(); return; }
    streams.get(id)?.stdin(body);
  }

  // ---- output ----
  const idle = () => new Promise(resolve => timers.setTimeout(resolve, 10));
  let sendChain = Promise.resolve();
  /** Bytes of a stream, in order: every send waits for the one before (a command's output, then its exit). */
  function send(kind, id, bytes) { const next = sendChain.then(() => sendNow(kind, id, bytes)); sendChain = next.catch(() => {}); return next; }
  async function sendNow(kind, id, bytes) {
    for (let at = 0; at < bytes.length; at += CHUNK) {
      const socket = S.socket; if (!socket || socket.readyState !== 1) return;
      while (socket.bufferedAmount > HIGH_WATER && S.socket === socket) await idle();
      const part = bytes.subarray(at, Math.min(bytes.length, at + CHUNK)), frame = new Uint8Array(5 + part.length);
      frame[0] = kind; new DataView(frame.buffer).setUint32(1, id >>> 0); frame.set(part, 5); socket.send(frame);
    }
  }
  const text = (kind, id, value, pty = false) => value ? send(kind, id, encoder.encode(pty ? String(value).replace(/\r?\n/g, '\r\n') : String(value))) : Promise.resolve();

  // ---- commands ----
  /** One shell line in the interpreter, its output sent as it comes (logcat without -d) and at the end. -> exit code */
  async function runLine(id, line, { exec = false, pty = false, signal }) {
    trace(`adb (adb): ${line}`.slice(0, 400));
    const result = await adb.runShell(line, { follow: { write: value => { text(KIND_OUT, id, value, pty); }, signal } });
    if (signal.aborted) return result.code;
    if (result.binary) await send(KIND_OUT, id, new Uint8Array(await result.binary.arrayBuffer())); else await text(KIND_OUT, id, result.stdout, pty);
    if (!exec) await text(KIND_ERR, id, result.stderr, pty);
    if (result.notes?.length) trace(`adb (adb): ${result.notes.join(' ')}`.slice(0, 600));
    return result.code;
  }
  function openStream(message, say) {
    const id = message.id, kind = message.kind;
    if (kind === 'service') return serviceStream(message, say);
    if (kind !== 'shell' && kind !== 'exec') { say({ t: 'refuse', id, message: `unknown stream kind ${kind}` }); return; }
    const command = String(message.command ?? ''), controller = new AbortController();
    const stream = { cancel: () => controller.abort(), stdin: () => {}, eof: () => {} };
    streams.set(id, stream); say({ t: 'ok', id });
    const finish = async code => { await sendChain; if (streams.get(id) === stream) { streams.delete(id); say({ t: 'exit', id, code: Number.isInteger(code) ? code & 0xff : 1 }); } };
    if (command.trim() !== '' || kind === 'exec') { runLine(id, command, { exec: kind === 'exec', pty: !!message.pty, signal: controller.signal }).then(finish, error => { text(KIND_ERR, id, `${error?.message ?? error}\n`).then(() => finish(1)); }); return; }
    if (message.pty) interactive(id, stream, controller, finish); else piped(id, stream, controller, finish);
  }
  /** adb shell with a terminal: a prompt, echo, backspace, Ctrl-C (cancels the line or the command), Ctrl-D or exit (ends). */
  function interactive(id, stream, controller, finish) {
    const prompt = `${S.name || 'APK-LAB'}:/ $ `, decoder = new TextDecoder();
    let line = '', last = 0, running = null, pending = '', escape = false;
    trace('adb (adb): interactive shell opened');
    const write = value => text(KIND_OUT, id, value);
    write(prompt);
    const feed = async characters => {
      for (const ch of characters) {
        if (controller.signal.aborted) return;
        if (running) {   // while a command runs only Ctrl-C counts; the rest waits
          if (ch === '\x03') { running.abort(); write('^C\r\n'); } else pending += ch;
          continue;
        }
        if (escape) { if (/[A-Za-z~]/.test(ch)) escape = false; continue; }
        if (ch === '\x1b') { escape = true; continue; }
        if (ch === '\r' || ch === '\n') {
          write('\r\n'); const command = line.trim(); line = '';
          if (command === 'exit' || command.startsWith('exit ')) { const code = Number(command.split(/\s+/)[1] ?? last); finish(Number.isInteger(code) ? code : last); return; }
          if (command) {
            running = new AbortController(); const stop = () => running?.abort(); controller.signal.addEventListener('abort', stop, { once: true });
            last = await runLine(id, command, { pty: true, signal: running.signal }).catch(() => 1);
            controller.signal.removeEventListener('abort', stop); running = null;
            if (controller.signal.aborted) return;
          }
          write(prompt);
          if (pending) { const rest = pending; pending = ''; await feed(rest); }
          continue;
        }
        if (ch === '\x03') { line = ''; write('^C\r\n' + prompt); continue; }
        if (ch === '\x04') { if (!line) { write('\r\n'); finish(last); return; } continue; }
        if (ch === '\x7f' || ch === '\b') { if (line) { line = [...line].slice(0, -1).join(''); write('\b \b'); } continue; }
        if (ch < ' ' && ch !== '\t') continue;
        line += ch; write(ch);
      }
    };
    let chain = Promise.resolve();
    stream.stdin = bytes => { const characters = decoder.decode(bytes, { stream: true }); chain = chain.then(() => feed(characters)).catch(() => {}); };
    stream.eof = () => { chain = chain.then(() => finish(last)); };
  }
  /** adb shell with its stdin from a pipe (no terminal): the lines are read until the end of stdin, then run one by one; the status is that of the last one. */
  function piped(id, stream, controller, finish) {
    const decoder = new TextDecoder(); let input = '';
    stream.stdin = bytes => { input += decoder.decode(bytes, { stream: true }); };
    stream.eof = async () => {
      input += decoder.decode(); let last = 0;
      for (const raw of input.split('\n')) {
        const line = raw.replace(/\r$/, '').trim(); if (!line) continue;
        if (line === 'exit' || line.startsWith('exit ')) { const code = Number(line.split(/\s+/)[1] ?? last); last = Number.isInteger(code) ? code : last; break; }
        last = await runLine(id, line, { signal: controller.signal }).catch(() => 1);
        if (controller.signal.aborted) return;
      }
      finish(last);
    };
  }
  async function serviceStream(message, say) {
    const id = message.id, service = String(message.service ?? '');
    trace(`adb (adb): service ${service}`.slice(0, 200));
    if (service === 'root:' || service === 'unroot:') { say({ t: 'ok', id }); await text(KIND_OUT, id, service === 'root:' ? 'adbd cannot run as root in production builds\n' : 'adbd not running as root\n'); say({ t: 'exit', id, code: 0 }); return; }   // the device is a production (user) build
    if (service === 'framebuffer:' && typeof framebuffer === 'function') {
      let shot = null; try { shot = await framebuffer(); } catch { shot = null; }
      if (!shot) { say({ t: 'refuse', id, message: 'framebuffer: no screen to capture (no app open)' }); return; }
      say({ t: 'ok', id }); await send(KIND_OUT, id, framebufferBytes(shot)); say({ t: 'exit', id, code: 0 }); return;
    }
    say({ t: 'refuse', id, message: refusal(service) });
  }

  // ---- files (push, pull, install) ----
  async function fileRequest(message, say) {
    const { id, op, path } = message, fail = error => say({ t: 'file', id, ok: false, message: String(error?.message ?? error ?? 'failed').split('\n')[0] });
    try {
      if (op === 'stat') { const stat = await adb.files.stat(path); if (!stat) return fail('No such file or directory'); say({ t: 'file', id, ok: true, ...stat }); return; }
      if (op === 'list') { const entries = await adb.files.list(path); if (!entries) return fail('No such file or directory'); say({ t: 'file', id, ok: true, entries }); return; }
      if (op === 'read') {
        const blob = await adb.files.read(path), bytes = new Uint8Array(await blob.arrayBuffer());
        trace(`adb (adb): pull ${path} (${bytes.length} bytes)`.slice(0, 400));
        say({ t: 'file', id, ok: true, size: bytes.length }); await send(KIND_OUT, id, bytes); return;
      }
      if (op === 'write') {
        const size = Math.max(0, Number(message.size) || 0);
        const done = async chunks => {
          writes.delete(id);
          try { const notes = await adb.files.write(path, new Blob(chunks), { mtime: Number(message.mtime) || null }); trace(`adb (adb): push ${path} (${size} bytes)${notes.length ? ` ${notes.join(' ')}` : ''}`.slice(0, 600)); say({ t: 'file', id, ok: true }); }
          catch (error) { fail(error); }
        };
        if (!size) { await done([]); return; }
        const write = { chunks: [], got: 0, size }; write.done = () => done(write.chunks); writes.set(id, write); return;
      }
      fail(`file operation ${op} is not supported`);
    } catch (error) { fail(error); }
  }
  async function consoleRequest(message, say) {
    trace(`adb (adb): emu ${message.command}`.slice(0, 200));
    let answer; try { answer = await consoleCommand(message.command, controls); } catch (error) { answer = { ok: false, text: String(error?.message ?? error) }; }
    say({ t: 'console', id: message.id, ok: !!answer.ok, text: answer.text ?? '' });
  }

  return {
    /** Look for an adb relay now and keep looking while there is none (growing pause); connects as soon as one answers. */
    watch() { if (S.replaced) return; S.watching = true; if (!S.socket) { S.attempt = 0; look(); } },
    /** Look again now (the relay was found by the page's detector, the tab became visible, the Proxy field changed). */
    nudge() { if (!S.watching || S.socket || S.replaced) return; S.attempt = 0; if (S.timer !== null) { timers.clearTimeout(S.timer); S.timer = null; } look(); },
    /** The device's properties may have changed (another ABI configuration, a custom identity): when what adb was told differs, the device leaves adb and comes back with them. */
    async recheck() {
      if (!S.socket || S.state !== 'connected' || S.sent === null) return false;
      let now = {}; try { now = (await props()) ?? {}; } catch { return false; }
      if (announced(now) === S.sent || !S.socket) return false;
      trace('adb: the device\'s properties changed (ABIs, build); it leaves adb for a few seconds so adb and Android Studio read them again');
      S.pauseMs = reannounceMs; try { S.socket.close(); } catch { /* closing */ } return true;
    },
    /** Close the channel and stop looking. */
    stop() { S.watching = false; if (S.timer !== null) { timers.clearTimeout(S.timer); S.timer = null; } const socket = S.socket; if (socket) { try { socket.close(); } catch { /* closing */ } } },
    get state() { return { state: S.state, serial: S.serial, name: S.name, message: S.message, replaced: S.replaced }; },
  };
}
