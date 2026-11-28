// The Usage view of the Code tool (docs/USAGE-CLEANUP.md): how big each folder, file, DEX and package of the APK is, which classes the run reached, and the downloads made from
// that -- the trimmed copy of the APK without the classes nothing reached (unsigned), and the class lists the Gradle task (tools/gradle/usage-trim.gradle.kts) reads.
// The Worker computes everything (src/apk-usage.js through the code-service message); this module only paints it. Imported by src/code-browser.js the first time the Usage
// view is shown: the page's start loads none of it. DOM only through `root` and `doc`.

const KB = 1024, MB = KB * 1024;
export const formatBytes = n => n === null || n === undefined ? '—' : n >= MB ? `${(n / MB).toFixed(n >= 10 * MB ? 1 : 2)} MB` : n >= KB ? `${(n / KB).toFixed(n >= 10 * KB ? 0 : 1)} KB` : `${n} B`;
const share = (part, whole) => whole ? `${Math.round(1000 * part / whole) / 10}%` : '—';
const dotted = descriptor => descriptor.startsWith('L') && descriptor.endsWith(';') ? descriptor.slice(1, -1).replaceAll('/', '.') : descriptor;

/** `vm.codeService(op, args)` asks the Worker; `openClass(descriptor)` shows a class in the Code tool; `save(name, blob)` hands a file to the user. */
export function createUsagePanel({ root, doc = globalThis.document, vm, openClass = () => {}, save, packageName = () => null }) {
  const h = (tag, props = {}, ...children) => {
    const el = doc.createElement(tag);
    for (const [k, v] of Object.entries(props)) { if (v === undefined || v === null || v === false) continue; if (k === 'class') el.className = v; else if (k === 'text') el.textContent = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? '' : String(v)); }
    for (const child of children.flat()) if (child !== null && child !== undefined && child !== false) el.append(child);
    return el;
  };
  const S = { report: null, loading: null, busy: false, note: '' };
  const status = h('p', { class: 'cb-usage-status', role: 'status', 'aria-live': 'polite' });
  const content = h('div', { class: 'cb-usage-content' });
  root.replaceChildren(status, content);
  const setStatus = text => { status.textContent = text; };
  const base = () => (packageName() ?? 'app').replace(/[^\w.-]+/g, '_');

  async function load() {
    if (S.loading) return S.loading;
    setStatus('Measuring the APK and what the run reached…');
    S.loading = (async () => {
      try { S.report = await vm.codeService('usage-report', { limit: 300 }); setStatus(''); paint(); }
      catch (error) { setStatus(`Usage report failed: ${error.message}`); }
      finally { S.loading = null; }
    })();
    return S.loading;
  }
  async function download(kind) {
    if (S.busy) return; S.busy = true; paintButtons();
    try {
      if (kind === 'apk') {
        setStatus('Writing the trimmed copy…');
        const t = await vm.codeService('usage-trim', {});
        save(`${base()}-trimmed-unsigned.apk`, new Blob([t.bytes], { type: 'application/vnd.android.package-archive' }));
        setStatus(`Trimmed copy: ${formatBytes(t.before)} → ${formatBytes(t.after)}, ${t.dex.reduce((n, d) => n + d.removed, 0)} classes left out. It is unsigned: sign it with apksigner to install it.`);
      } else {
        const { text } = await vm.codeService('usage-list', { which: kind });
        const header = `# ${kind} classes of ${packageName() ?? 'the app'}, from the APK Web Lab usage report (one class per line; '#' starts a comment)\n`;
        save(`${base()}-${kind}-classes.txt`, new Blob([header + text], { type: 'text/plain' }));
        setStatus(`${kind === 'kept' ? 'Kept' : kind === 'reached' ? 'Reached' : 'Removable'} classes saved (${text.split('\n').length - 1}).`);
      }
    } catch (error) { setStatus(`Download failed: ${error.message}`); }
    finally { S.busy = false; paintButtons(); }
  }
  const buttons = [
    h('button', { type: 'button', class: 'cb-button', text: 'Refresh', title: 'Measure again: what the run reached since', onclick: () => { S.report = null; load(); } }),
    h('button', { type: 'button', class: 'cb-button cb-primary', text: 'Trimmed APK', title: 'The APK without the classes the run never reached (unsigned)', onclick: () => download('apk') }),
    h('button', { type: 'button', class: 'cb-button', text: 'Kept classes', title: 'The list the Gradle task keeps (tools/gradle/usage-trim.gradle.kts)', onclick: () => download('kept') }),
    h('button', { type: 'button', class: 'cb-button', text: 'Removable classes', onclick: () => download('removable') }),
  ];
  function paintButtons() { for (const b of buttons.slice(1)) b.disabled = S.busy || !S.report; buttons[0].disabled = S.busy; }

  const table = (headers, rows) => h('table', { class: 'cb-table cb-usage-table' }, h('thead', {}, h('tr', {}, ...headers.map(text => h('th', { text })))), h('tbody', {}, ...rows));
  const num = text => h('td', { class: 'cb-num', text });
  function paint() {
    const r = S.report; if (!r) { content.replaceChildren(); return; }
    const c = r.classes, dexBefore = r.dex.reduce((n, d) => n + d.size, 0), removable = c.removableBytes;
    const sources = r.sources ?? {};
    const reachedHow = r.engine === 'wasm'
      ? `WebAssembly core: ${sources.linker ?? 0} of the APK's classes laid out by this run, ${sources.prepared ?? 0} prepared from an earlier run of this APK`
      : `JavaScript engine: ${sources.jsMethods ?? 0} methods called${sources.methodsTruncated ? ' (the per-method list is full: classes count from initialization and Class objects too)' : ''}`;
    content.replaceChildren(
      h('div', { class: 'cb-usage-actions' }, ...buttons),
      h('p', { class: 'cb-usage-warn', text: 'A class the run did not reach may still be needed by a path it did not take (another screen, a notification, an error, reflection on a name built at run time). Use every screen first; the trimmed copy is for testing how small the app gets, not a release build.' }),
      h('dl', { class: 'cb-dl' },
        ...[['APK', `${formatBytes(r.apk.compressed)} (${formatBytes(r.apk.size)} expanded), ${r.apk.entries} entries`],
          ['Classes', `${c.total} in the base APK's DEX; ${c.reached} reached (${share(c.reached, c.total)}); ${c.kept} kept with their supertypes, run-time annotations and the manifest's ${c.manifest}`],
          ['Removable', `${c.removable} classes, about ${formatBytes(removable)} of the ${formatBytes(dexBefore)} of DEX (${share(removable, dexBefore)}; the string, type and method tables stay)`],
          ['Methods', `${r.methods.reached} of ${r.methods.total} with code were reached (${share(r.methods.reached, r.methods.total)})`],
          ['Reached by', reachedHow]].flatMap(([k, v]) => [h('dt', { text: k }), h('dd', { text: v })])),
      h('h4', { text: 'Largest folders' }),
      table(['Folder', 'Files', 'In the APK', 'Expanded'], r.folders.slice(0, 40).map(f => h('tr', {}, h('td', { text: f.path, style: `padding-left:${(f.depth - 1) * 12}px` }), num(String(f.files)), num(formatBytes(f.compressed)), num(formatBytes(f.size))))),
      h('h4', { text: 'Largest files' }),
      table(['File', 'In the APK', 'Expanded', ''], r.files.slice(0, 40).map(f => h('tr', {}, h('td', { text: f.path }), num(formatBytes(f.compressed)), num(formatBytes(f.size)), h('td', { text: f.stored ? 'stored' : '' })))),
      h('h4', { text: 'DEX files' }),
      table(['File', 'Size', 'Classes', 'Reached', 'Kept', 'Kept bytes'], r.dex.map(d => h('tr', {}, h('td', { text: d.name }), num(formatBytes(d.size)), num(String(d.classes)), num(String(d.reached)), num(String(d.kept)), num(`${formatBytes(d.keptClassBytes)} of ${formatBytes(d.classBytes)}`)))),
      h('h4', { text: 'Packages, by removable bytes' }),
      table(['Package', 'Classes', 'Reached', 'Size', 'Removable'], r.packages.slice(0, 60).map(p => h('tr', {}, h('td', { text: p.name }), num(String(p.classes)), num(`${p.reached} (${share(p.reached, p.classes)})`), num(formatBytes(p.bytes)), num(formatBytes(p.removableBytes))))),
      h('h4', { text: `Largest removable classes${c.removable > r.removable.length ? ` (the first ${r.removable.length} of ${c.removable})` : ''}` }),
      table(['Class', 'Bytes', 'DEX'], r.removable.slice(0, 200).map(x => h('tr', {}, h('td', {}, h('button', { type: 'button', class: 'cb-link', text: dotted(x.descriptor), onclick: () => openClass(x.descriptor) })), num(formatBytes(x.bytes)), h('td', { text: x.dex })))),
    );
    paintButtons();
  }
  return {
    /** Shows the report, measuring it the first time (or after reset). */
    show() { if (!S.report) load(); else paint(); },
    /** A new APK (or the VM ended): what was measured is dropped. */
    reset() { S.report = null; content.replaceChildren(); setStatus(''); },
  };
}
