import { APKWorkerClient } from './apk-worker-client.js?v=c3cc2e934d2f';
import { layoutBoundsRects, drawLayoutBounds } from './layout-bounds.js?v=c3cc2e934d2f';
import { FrameMeter, SAMPLE_MS } from './frame-meter.js?v=c3cc2e934d2f';
import { drawFrameGraph } from './frame-graph.js?v=c3cc2e934d2f';
import { clientIdentityStatus } from './client-identity.js?v=c3cc2e934d2f';
import { loadDeviceSettings, sanitizeSettings, defaultDeviceSettings, resolveDevice, deviceForVM, vmDeviceModel, DEFAULT_ENGINE, proxyState, relayChannelState, customIdentityForLoad, sanitizeCustomIdentity } from './device-settings.js?v=c3cc2e934d2f';
import { DEFAULT_PROFILE_ID, COMPACT_CORE_MEMORY, createFleetStore, storageDbForInstance, instanceLabel, nextSlotIndex } from './device-fleet.js?v=c3cc2e934d2f';
import { createFleetUI } from './device-fleet-ui.js?v=c3cc2e934d2f';
import { initCollapsibleSections } from './panel-sections.js?v=c3cc2e934d2f';
import { warmupLabel } from './warmup.js?v=c3cc2e934d2f';
import { createApkShelf, indexedDbShelfBackend, printableShelfId, resolveShelfApp } from './apk-shelf.js?v=c3cc2e934d2f';
import { ISO_COUNTRIES } from './iso-codes-data.js?v=c3cc2e934d2f';
import { initHelpTips } from './help-tips.js?v=c3cc2e934d2f';
import { initControlPanelUI } from './control-panel-ui.js?v=c3cc2e934d2f';
import { createToolDock } from './tool-dock.js?v=c3cc2e934d2f';
import { createPermissionsPanel } from './permissions-panel.js?v=c3cc2e934d2f';
import { createSharedFilesPanel } from './shared-files-panel.js?v=c3cc2e934d2f';
import { createAppDataPanel } from './app-data-panel.js?v=c3cc2e934d2f';
import { createCameraLab } from './camera-lab.js?v=c3cc2e934d2f';
import { createOverridesPanel } from './overrides-panel.js?v=c3cc2e934d2f';
import { createMethodHooksPanel } from './method-hooks-panel.js?v=c3cc2e934d2f';
import { createCodeTool } from './code-tool-loader.js?v=c3cc2e934d2f';   // the Code tool and the debugger: their modules load on first use (src/code-tool-loader.js)
import { createMicrogEntriesPanel } from './microg-entries-panel.js?v=c3cc2e934d2f';
import { createMicrogServicesPanel } from './microg-services-panel.js?v=c3cc2e934d2f';
import { microgDataText, canClearMicrogData } from './microg-data-panel.js?v=c3cc2e934d2f';
import { canAddGoogleAccount, googleAccountText } from './microg-account-panel.js?v=c3cc2e934d2f';
import { MICROG_SERVICES } from './microg-services.js?v=c3cc2e934d2f';
import { createMicrogSettingsDialog } from './microg-settings-dialog.js?v=c3cc2e934d2f';
import { createOrientationLock } from './orientation-lock.js?v=c3cc2e934d2f';
import { createIgnoredActivitiesPanel } from './ignored-activities-panel.js?v=c3cc2e934d2f';
import { createHostMapPanel } from './host-map-panel.js?v=c3cc2e934d2f';
import { createEndpointMocksPanel } from './endpoint-mocks-panel.js?v=c3cc2e934d2f';
import { createHarReplayPanel } from './har-replay-panel.js?v=c3cc2e934d2f';
import { sanitizeNetworkCondition } from './network-conditions.js?v=c3cc2e934d2f';
import { createBlockedCallsPanel } from './blocked-calls-panel.js?v=c3cc2e934d2f';
import { createAdsPanel } from './ads-panel.js?v=c3cc2e934d2f';
import { MAX_PLUGINS } from './plugin-store.js?v=c3cc2e934d2f';
import { buildConfigDocument, parseConfigDocument, describeConfigDocument, planPluginImport, serializeConfig, configFileName, NOT_INCLUDED } from './config-bundle.js?v=c3cc2e934d2f';
import { EVENT_SECONDS_STEPS } from './time-limits.js?v=c3cc2e934d2f';
import { MEMORY_STEPS_MIB, memoryBudget } from './memory-budget.js?v=c3cc2e934d2f';
import { CORE_MEMORY_DEFAULT, checkCoreMemory, sameCoreMemory } from './core-memory.js?v=c3cc2e934d2f';
import { isCrossOriginIsolated, coopSupport, ensureCoopIsolation, disableCoopIsolation, clearCoopReloadGuard } from './coop-isolation.js?v=c3cc2e934d2f';
import { createDeviceView, createViewState, whenVmFree } from './device-view.js?v=c3cc2e934d2f';
import { createTaskSwitcher } from './task-switcher.js?v=c3cc2e934d2f';
import { createDeviceZoom } from './device-zoom.js?v=c3cc2e934d2f';
import { buildDiagnosticReport, causeOf } from './diagnostic-report.js?v=c3cc2e934d2f';
import { formatApiGapReport } from './api-gap-scan.js?v=c3cc2e934d2f';
import { createLogcatPanel, createLogcatStore } from './logcat-panel.js?v=c3cc2e934d2f';
import { createComposeInspectorPanel, flattenViews, buildLayoutBoundsElements } from './compose-inspector-panel.js?v=c3cc2e934d2f';
import { createNetlogPanel, createNetlogStore, addAllowedHost } from './netlog-panel.js?v=c3cc2e934d2f';
import { createPluginHost, layoutBoundsElementOut } from './plugin-host.js?v=c3cc2e934d2f';
import { captureImage, paintScreen, drawnByDom, renderDomElement } from './screen-capture.js?v=c3cc2e934d2f';
import { createAppPalette } from './app-palette.js?v=c3cc2e934d2f';
import { createScreenRecorder } from './screen-recorder.js?v=c3cc2e934d2f';
import { createDeviceMedia } from './device-media.js?v=c3cc2e934d2f';
import { createPluginsPanel, powerStatsText } from './plugins-panel.js?v=c3cc2e934d2f';
import { createExtensionStore } from './extension-store.js?v=c3cc2e934d2f';
import { createMcpTools, waitScreenReady } from './mcp-tools.js?v=c3cc2e934d2f';
import { createAdb } from './adb-commands.js?v=c3cc2e934d2f';
import { identityProperties, identityText, customIdentityFor } from './device-identity.js?v=c3cc2e934d2f';
import { createCustomIdentityPanel } from './custom-identity-panel.js?v=c3cc2e934d2f';
import { createAdbTerminal } from './adb-terminal.js?v=c3cc2e934d2f';
import { memorySummary } from './worker-memory.js?v=c3cc2e934d2f';
import { createMcpLink, migrateMcpSettings, mcpServeCommand, mcpAgentSetup, MCP_AGENTS, mcpBridgePort } from './mcp-link.js?v=c3cc2e934d2f';
import { createRelayDetector, localNetworkAccess, effectiveProxy, describeProxyForTrace, relayScriptUrl, relayPortFromProxy, relayStartCommand } from './relay-detect.js?v=c3cc2e934d2f';
import { createRelayAdb, relayAdbBase } from './relay-adb.js?v=c3cc2e934d2f';
import { createPluginNetRoutes } from './plugin-net-routes.js?v=c3cc2e934d2f';
import { createModalHost } from './lab-modal.js?v=c3cc2e934d2f';
import { openPackageModal, defaultActivity } from './package-modal.js?v=c3cc2e934d2f';
import { createCustomScreenPanel } from './custom-screen-panel.js?v=c3cc2e934d2f';
import { createDeviceFullscreen } from './device-fullscreen.js?v=c3cc2e934d2f';
import { createSideTabHost, createTabAction } from './lab-side-tabs.js?v=c3cc2e934d2f';
import { createDragLayer } from './lab-drag.js?v=c3cc2e934d2f';
import { createLabScroll } from './lab-scroll.js?v=c3cc2e934d2f';
import { createGlSurfaces } from './gl-surfaces.js?v=c3cc2e934d2f';
import { createHighlightLayer, createHighlightAction } from './lab-highlight.js?v=c3cc2e934d2f';
import { createOverlayHost, createOverlayAction, frameGeometry } from './lab-overlays.js?v=c3cc2e934d2f';
import { buildDeepLinkRequest, describeDeepLink } from './deep-link-panel.js?v=c3cc2e934d2f';
import { resolveIntentFields } from './intent-resolver.js?v=c3cc2e934d2f';
const $ = (id) => document.getElementById(id);
const DEVICE_DOM_IDS = new Set([
  'android-device', 'android-screen', 'android-content', 'android-window-layer', 'android-action-mode-layer',
  'boot-overlay', 'boot-app-icon', 'boot-caption', 'layout-bounds-canvas', 'frame-graph-canvas',
  'lab-highlight-layer', 'debug-paused-overlay', 'permission-dialog', 'perm-icon', 'perm-question',
  'perm-detail', 'perm-allow', 'perm-once', 'perm-deny', 'system-picker',
  'sysbar-status', 'sysbar-clock', 'sysbar-wifi', 'sysbar-cell', 'sysbar-battery-level', 'sysbar-bolt', 'sysbar-nav',
]);
const supportsFleetDom = typeof document?.createElement === 'function' && typeof $('android-device')?.cloneNode === 'function';
const cleanDeviceTemplate = supportsFleetDom ? $('android-device').cloneNode(true) : null;
const fleetStore = createFleetStore();
const sessions = [];
let activeSession = null;
let stageMode = 'single';
let fleetUI = null;
let deviceSeq = 0;

function createSessionState(initial = {}) {
  return {
    mode: 'apk', runtime: null, inventory: null, apkRunning: false, canGoBack: false, busy: false, trace: [],
    composeStarted: false, composeReady: false, composeTimer: null, catalogLoading: false, currentSource: null,
    launchAttempted: false, operation: 0, operationTimer: null, abortController: null, lastAPKError: null,
    logcatStore: createLogcatStore({ maxLines: 3000 }), logcatTotal: 0, logcatStreamingSent: false,
    netlogStore: createNetlogStore({ maxEntries: 1500 }), lastAppData: null, lastMicrogData: null,
    microgAccount: { pending: false, outcome: null }, rendererStatus: null, apiGaps: null,
    lastVmHealth: null, lastSnapshot: null, errorReport: null, runProxy: null, oomSeen: 0,
    ...createViewState(),
    ...initial,
  };
}

function makeSessionObject(profile, slotIndex) {
  const vm = new APKWorkerClient();
  const s = createSessionState();
  const settings = sanitizeSettings(profile?.settings ?? loadDeviceSettings());
  return {
    id: `dev-${++deviceSeq}`,
    profileId: profile?.id ?? DEFAULT_PROFILE_ID,
    profileName: profile?.name ?? 'Default',
    slotIndex,
    label: instanceLabel(profile?.name ?? 'Default', slotIndex),
    storageDb: storageDbForInstance(profile?.id ?? DEFAULT_PROFILE_ID, slotIndex),
    vm,
    state: s,
    deviceState: { settings, clockTimer: null, bars: null },
    glSurfaces: createGlSurfaces(),
    frameMeter: new FrameMeter(),
    frameGraphTimer: null,
    frameGraphDraw: 0,
    slotEl: null, slotDotEl: null, slotTitleEl: null, slotAppEl: null, slotSoloBtn: null, slotCloseBtn: null,
    dom: $,
    deviceView: null,
    taskSwitcher: null,
    appPalette: null,
  };
}

const initialProfile = fleetStore.get(DEFAULT_PROFILE_ID) ?? fleetStore.list()[0];
const primarySession = makeSessionObject(initialProfile, 1);
sessions.push(primarySession);
activeSession = primarySession;
let state = primarySession.state;
let deviceState = primarySession.deviceState;
let glSurfaces = primarySession.glSurfaces;
let frameMeter = primarySession.frameMeter;
let deviceView = null;
let taskSwitcher = null;
const activeDom = (id) => activeSession ? activeSession.dom(id) : $(id);

// Proxy forwarding every panel/controller property & RPC to whichever device is currently focused.
const apkVM = new Proxy({}, {
  get(_target, prop) {
    const vm = activeSession?.vm;
    if (!vm) return undefined;
    const value = Reflect.get(vm, prop, vm);
    return typeof value === 'function' ? value.bind(vm) : value;
  },
  set(_target, prop, value) {
    const vm = activeSession?.vm;
    if (!vm) return true;
    return Reflect.set(vm, prop, value, vm);
  },
  has(_target, prop) { return !!activeSession?.vm && (prop in activeSession.vm); },
  ownKeys() { return activeSession?.vm ? Reflect.ownKeys(activeSession.vm) : []; },
  getOwnPropertyDescriptor(_target, prop) { return activeSession?.vm ? Reflect.getOwnPropertyDescriptor(activeSession.vm, prop) : undefined; },
});
// The device's home screen keeps every APK opened here (src/apk-shelf.js: this browser's IndexedDB, with the file handle where the browser gives one), one icon beside the other.
const apkShelf = (() => { try { const backend = indexedDbShelfBackend(); return backend ? createApkShelf(backend) : null; } catch { return null; } })();
/** Records the launcher label and icon of this run on its home-screen entry. The VM can answer before the APK is saved (a new file has no entry yet): the save calls this again. */
function describeSavedApp(session = activeSession) {
  const s = session?.state ?? state, known = s.launcherInfo, info = known?.info;
  if (!apkShelf || !s.shelfId || !info || known.inventory !== s.inventory || !(info.label || info.icon)) return;
  apkShelf.describe(s.shelfId, { label: info.label ?? null, icon: info.icon ?? null }).then(refreshShelf).catch(() => {});
}
/** The Activities of a manifest that answer Intents (those with filters), as the home screen keeps them for each installed app: what a deep link is resolved against while the
 *  app is not the one in the VM. */
const intentActivities = inventory => (inventory?.activities ?? []).filter(activity => activity.filters?.length).map(activity => ({ name: activity.name, enabled: activity.enabled ?? null, filters: activity.filters }));
async function refreshShelf() {
  if (!apkShelf) return;
  try {
    const items = await apkShelf.list();
    for (const s of sessions) s.taskSwitcher?.setShelf(items, s.state.shelfId ?? null);
  } catch (error) { appendTrace(`Home screen: ${error?.message ?? error}`); }
}
async function openSavedAppFor(session, id) {
  if (!apkShelf || !session) return;   // another app while one loads or runs: importSource ends that session's VM first
  session.state.reimportShelfId = null;
  try {
    const got = await apkShelf.file(id); if (!got) { await refreshShelf(); return; }
    appendTraceFor(session, got.fromDisk ? `Opening ${got.file.name} from disk (file saved on the home screen)` : `Opening the saved copy of ${got.file.name}${got.note ? ` (${got.note})` : ''}`);
    await importSourceFor(session, { file: got.file, name: got.file.name, shelfId: id }, true);   // a tap on a launcher icon starts the app
  } catch (error) {
    // The stored APK cannot be used (src/apk-shelf.js ShelfFileError): the icon stays, marked, and the error offers to choose the file again, which replaces that copy.
    if (error?.reimport && error.shelfId) { session.state.reimportShelfId = error.shelfId; await refreshShelf(); }
    reportAPKErrorFor(session, error, 'Could not open the saved app', { crash: false });
  }
}
function openSavedApp(id) { return openSavedAppFor(activeSession, id); }
// The browser's file picker with a handle (showOpenFilePicker), for every format the lab opens. Returns { handle } once a file is chosen, 'cancelled' when the user closed
// it, or null when this browser refused to show it (the caller then opens the plain input, once). After a file is chosen, nothing opens a second picker: a problem reading or
// opening that file is reported (it used to fall through to the plain input, so the picker came back right after the user chose a file).
const APK_PICKER_TYPES = [{ description: 'Android app (.apk, .aab, .apks, .xapk, .apkm)', accept: { 'application/vnd.android.package-archive': ['.apk', '.apks', '.xapk', '.apkm'], 'application/octet-stream': ['.aab', '.apks', '.xapk', '.apkm'] } }];
// Some embedded browsers show the handle picker but then refuse handle.getFile() (NotAllowedError). Once that happens, this browser uses the plain input from then on (remembered).
const HANDLE_PICKER_KEY = 'apkweb.handlePicker.unusable';
// An embedded Chromium (its brand list names no browser vendor, as an app's web view) shows the handle picker and refuses the file afterwards, so the person would choose the file
// twice: there the plain input is used from the first time. Navigators without a brand list are not Chromium and have no handle picker.
const isVendorBrowser = () => (navigator.userAgentData?.brands ?? []).some(({ brand }) => /Google Chrome|Microsoft Edge|Opera|Brave|Vivaldi|Yandex/i.test(brand));
const handlePickerUsable = () => { if (!isVendorBrowser()) return false; try { return typeof window.showOpenFilePicker === 'function' && localStorage.getItem(HANDLE_PICKER_KEY) !== '1'; } catch { return typeof window.showOpenFilePicker === 'function'; } };
async function pickApkWithHandle() {
  if (!handlePickerUsable()) return null;
  try { const [handle] = await window.showOpenFilePicker({ types: APK_PICKER_TYPES, excludeAcceptAllOption: false }); return handle ? { handle } : 'cancelled'; }
  catch (error) { return error?.name === 'AbortError' ? 'cancelled' : null; }
}
/** Opens the chosen file. Returns false when this browser refused to read a picked handle: the caller then opens the plain input (this once; later picks go straight to it). */
async function openPickedApk({ handle }) {
  let file;
  try { file = await handle.getFile(); }
  catch (error) {
    if (error?.name === 'NotAllowedError' || error?.name === 'SecurityError') {
      try { localStorage.setItem(HANDLE_PICKER_KEY, '1'); } catch { /* the plain input is used this time anyway */ }
      setStatus('This browser does not let the page read the file chosen in its file picker; choose it once more in the standard picker (if it does not open by itself, click "choose a file" again; from now on only that picker opens)');
      return false;
    }
    reportAPKError(error, 'Could not read the chosen file', { crash: false }); return true;
  }
  try { await chooseFile(file, handle); } catch (error) { reportAPKError(error, 'Could not open the chosen file', { crash: false }); }
  return true;
}
/** "Choose the APK again": the file picker, for an installed app whose stored copy could not be opened. The file chosen takes that entry's place (its icon and label stay). */
async function reimportSavedApp() {
  const id = state.reimportShelfId; if (!id) return;
  dismissError(); state.pendingReplaceShelfId = id;
  const picked = await pickApkWithHandle();
  if (picked === 'cancelled') { state.pendingReplaceShelfId = null; return; }
  if (picked && await openPickedApk(picked)) return;
  $('apk-file').click();   // no usable handle picker here: the plain input; its change event takes pendingReplaceShelfId
}
async function removeSavedApp(item) {
  if (!apkShelf) return;
  const name = item.label || item.name;
  if (state.busy) { setStatus(`${name} can't be uninstalled while an APK is loading or an operation runs; wait for it to finish (or stop it) and try again`); return; }
  const yes = await modalHost.ask({ title: `Uninstall ${name}?`, message: 'The copy stored in this browser is deleted. The APK file on your disk is not changed.', confirmLabel: 'Uninstall', danger: true });
  if (!yes) return;
  if (state.shelfId === item.id && state.inventory) {   // the app on screen: it closes, as an uninstall closes it on a device
    cancelOperation(); markLastRunEnded(); state.currentSource = null; state.inventory = null; state.needsRestart = false;
    $('preview-name').textContent = 'App preview'; appInfo.render();
  }
  await apkShelf.remove(item.id); if (state.shelfId === item.id) state.shelfId = null; await refreshShelf(); setStatus(`${name} uninstalled`); appendTrace(`${name} uninstalled from the home screen (its stored copy deleted)`);
}
// The default device's VM Worker starts with the page and prewarms assets while the user picks an APK; extra devices start their Worker lazily when an APK opens.
setTimeout(() => primarySession.vm.prewarm?.(), 0);
const params = new URLSearchParams(location.search);
if (params.get('embed') === '1') document.body.classList.add('is-embedded');

function notifyParent(type, data = {}) {
  if (window.parent !== window) window.parent.postMessage({ type, ...data }, location.origin);
}
/** The empty stage's hint. The published site carries no example APKs (no catalog): there the hint does not point at an Examples tab that is not there. */
function emptyPreviewHint() { return !state.bundledApks ? 'Select an APK: it is installed and opened right away.' : 'Select an APK: it is installed and opened right away.<br>Or pick one of the examples in the Examples tab, on the bottom bar.'; }
function setStatus(message, kind = '') {
  $('status-text').textContent = message;
  $('status-dot').className = kind;
  state._lastBadgeKey = null;
  notifyParent('apk-lab-state', { mode: state.mode, status: message, running: kind === 'ok' });
}
// "Tela pronta" (src/screen-ready.js): the Activity and its fragments loaded and the screen is still; the title says what it still waits for.
function showScreenReady(ready) {
  const chip = $('screen-ready'); if (!chip) return;
  if (!ready || !state.apkRunning) { chip.hidden = true; return; }
  chip.hidden = false; chip.dataset.ready = String(!!ready.ready); chip.textContent = ready.ready ? '● ready' : '◌ loading';
  chip.title = ready.ready ? `Screen ready: ${ready.activity ?? ''}${ready.fragments?.length ? ` with ${ready.fragments.length} fragment(s)` : ''}` : `Still loading: ${(ready.waitingFor ?? []).join('; ')}`;
}
// "Aquecendo" (src/warmup.js): the VM is still paying for first-time work (classes, methods prepared on their first call); the title has the numbers.
function showWarmup(warmup) {
  const chip = $('vm-warmup'); if (!chip) return;
  const label = state.apkRunning ? warmupLabel(warmup) : null; if (!label) { chip.hidden = true; return; }
  chip.hidden = false; chip.dataset.ready = String(!label.warming); chip.textContent = label.text; chip.title = label.title;
}
function setBusyFor(session, busy) {
  if (!session) return;
  const s = session.state;
  s.busy = busy;
  if (session === activeSession) {
    if ($('clear-app-data')) $('clear-app-data').disabled = busy || !s.runtime;
    if ($('clear-microg-data')) $('clear-microg-data').disabled = !canClearMicrogData({ busy, running: !!s.runtime, loadedMicrog: s.loadedMicrog });
    showMicrogAccount(session);
    document.querySelectorAll('[data-inspect-apk]').forEach((button) => { button.disabled = button.dataset.available === 'false'; });   // another APK can be picked at any time (it replaces the current VM)
  }
  fleetUI?.syncSlotBar?.(session);
}
function setBusy(busy) { return setBusyFor(activeSession, busy); }
function formatTraceItems(trace) {
  return trace.map((item) => typeof item === 'string' ? item : JSON.stringify(item));
}
function flushTraceFor(session) {
  if (!session || session !== activeSession) return;
  const s = session.state;
  if (s.rawTrace) { s.trace = formatTraceItems(s.rawTrace); s.rawTrace = null; }
  if ($('trace')?.open !== false) $('trace-output').textContent = s.trace.join('\n') || 'No events recorded.';
  $('trace-count').textContent = `${s.trace.length} events`;
}
function appendTraceFor(session, message) {
  if (!session) return;
  const s = session.state;
  if (s.rawTrace) { s.trace = formatTraceItems(s.rawTrace); s.rawTrace = null; }
  s.trace.push(message);
  if (s.trace.length > 1000) s.trace = s.trace.slice(-1000);
  if (session === activeSession) {
    if ($('trace')?.open !== false) $('trace-output').textContent = s.trace.join('\n');
    $('trace-count').textContent = `${s.trace.length} events`;
  }
}
function appendTrace(message) { return appendTraceFor(activeSession, message); }
function updateTraceFor(session, snapshot) {
  if (!session || !Array.isArray(snapshot.trace)) return;
  const s = session.state;
  if (session === activeSession && $('trace')?.open !== false) {
    s.rawTrace = null;
    s.trace = formatTraceItems(snapshot.trace);
    $('trace-output').textContent = s.trace.join('\n') || 'No events recorded.';
    $('trace-count').textContent = `${s.trace.length} events`;
  } else {
    s.rawTrace = snapshot.trace;
    s.trace = [];
    if (session === activeSession) $('trace-count').textContent = `${snapshot.trace.length} events`;
  }
}
function updateTrace(snapshot) { return updateTraceFor(activeSession, snapshot); }
function resetWebViews(session = activeSession) { try { (session?.deviceView ?? deviceView)?.resetWebViews?.(); } catch { /* the device view is not created yet: no WebView exists either */ } }
function hideError() { $('error-panel').hidden = true; syncHomeButton(); }
/** "Screen state" from the live Worker (null when it is gone or has nothing loaded). */
/** The page-side account of a VM that cannot answer: why (no Worker, an operation still running, a failed request), the last signal it sent, its memory at the last snapshot and the tail of the log. */
function screenStateUnavailable(reason) {
  const pending = apkVM.pending, lines = ['Screen state', `The VM did not answer the state request: ${reason}.`];
  if (!apkVM.worker) lines.push('There is no Web Worker: no APK has been loaded in this page, or the Worker was ended (error, time limit or "Terminate"); reopen the APK.');
  else if (pending) lines.push(`The VM is still busy with the "${pending.type}" operation for ${Math.round((Date.now() - pending.startedAt) / 1000)} s; a busy Worker only answers between two events. The data below is the last signal it sent.`);
  if (apkVM.worker) { try { lines.push(apkVM.describeLastSignal(pending?.type ?? 'state').text); } catch { /* no signal yet */ } }
  const beat = apkVM.lastHeartbeat?.vm; if (beat) lines.push(`In the last signal: ${beat.objects} of ${beat.limit} live objects, ${beat.collections} garbage collections (${beat.gcMs} ms), top Activity: ${beat.activity ?? 'none'}. Collector: ${beat.gcEnabled ? 'on' : 'OFF'}, collection floor ${beat.gcFloor ?? '?'} objects, ${beat.gcBlocked ? `blocked right now by "${beat.gcBlocked}"` : 'free to collect right now'}, nested runs ${beat.nestedRuns ?? 0}, skipped collections ${JSON.stringify(beat.gcSkips ?? {})}.`);
  const health = state.lastVmHealth; if (health) lines.push(`Memory at the last frame: ${health.liveObjects} of ${health.limit} live objects (${Math.round(100 * health.liveObjects / health.limit)}%), ${health.collections ?? 0} collections, last event ${health.lastEventMs ?? 0} ms${health.oomCount ? `, ${health.oomCount} OutOfMemoryError` : ''}.`);
  lines.push(`Page status: ${$('status-text')?.textContent ?? ''}`, `Operation on screen: ${$('operation-panel')?.hidden ? 'none' : $('operation-message')?.textContent}`);
  const traceLines = state.rawTrace ? formatTraceItems(state.rawTrace) : (state.trace?.length ? state.trace : ($('trace-output')?.textContent ?? '').split('\n').filter(Boolean));
  const log = traceLines.slice(-25); if (log.length) lines.push('End of the execution log:', ...log.map(line => '  ' + line));
  return { text: lines.join('\n'), blank: false };
}
async function fetchScreenState() {
  if (!apkVM.worker) return screenStateUnavailable('no Worker');
  try { return await apkVM.screenState(); } catch (error) { return screenStateUnavailable(error?.message ?? String(error)); }
}
document.getElementById('screen-state-copy')?.addEventListener('click', async event => {
  const button = event.currentTarget, screen = await fetchScreenState(), report = screen.text;
  try { await navigator.clipboard.writeText(report); button.textContent = screen?.blank ? 'Copied (blank screen)' : 'Screen state copied'; }
  catch { $('trace-output').textContent = report; $('trace').open = true; getSelection()?.selectAllChildren($('trace-output')); button.textContent = 'Selected: copy with Cmd+C'; }
  setTimeout(() => { button.textContent = 'Copy screen state'; }, 2500);
});
/** The "== Summary ==" block of a report (at most 40 lines): what one photo of the screen must contain. */
function extractSummary(text) {
  const lines = String(text ?? '').split('\n'), start = lines.findIndex(line => /^== (Summary|Resumo) ==$/.test(line)); if (start < 0) return null;
  const end = lines.findIndex((line, index) => index > start && /^== (end of summary|fim do resumo) ==$/.test(line));
  // wrapped at ~70 characters with a hanging indent, never cut with an ellipsis: the overlay scrolls if the block is longer than the screen
  const wrap = line => { if (line.length <= 70) return [line]; const out = []; let rest = line, first = true; while (rest.length > 0) { const width = first ? 70 : 66; if (rest.length <= width) { out.push((first ? '' : '    ') + rest); break; } let cut = rest.lastIndexOf(' ', width); if (cut < 20) cut = width; out.push((first ? '' : '    ') + rest.slice(0, cut)); rest = rest.slice(cut).trimStart(); first = false; } return out; };
  return lines.slice(start, end > start ? end : start + 60).flatMap(wrap).join('\n');
}
function showSummary(text) {
  const summary = extractSummary(text) ?? 'Summary unavailable: there is no VM data yet (no APK running, or the Worker was ended before generating the report).';
  $('summary-text').textContent = summary; $('summary-overlay').hidden = false;
}
document.getElementById('summary-close')?.addEventListener('click', () => { $('summary-overlay').hidden = true; });
document.getElementById('screen-state-summary')?.addEventListener('click', async () => { const screen = await fetchScreenState(); showSummary(screen?.text); });
document.getElementById('error-summary')?.addEventListener('click', async () => { const report = state.errorReport ?? $('error-message').textContent; showSummary(extractSummary(report) ? report : (await fetchScreenState())?.text ?? report); });
document.getElementById('error-copy')?.addEventListener('click', async event => {
  const screen = await fetchScreenState(); if (!state.apiGaps) await apkVM.requestApiGaps?.(4000).catch(() => null);   // the Worker scans on request (asked when the error was shown): the copy waits a little for it
  const button = event.currentTarget, report = (state.errorReport ?? $('error-message').textContent) + (screen ? '\n\n' + screen.text : '') + '\n\n' + (state.apiGaps ? formatApiGapReport(state.apiGaps) : '(The static API estimate was not computed: no APK is loaded or its scan did not finish in time. Click Copy diagnostics again, or run scripts/report-apk-api-gaps.mjs on the APK.)') + (pluginHost.runningCount ? '\n\n' + powerStatsText(await apkVM.pluginPowerStatus().catch(() => pluginHost.workerStats) ?? { level: pluginHost.power }) : '');   // the static API estimate may arrive after the error was shown
  try { await navigator.clipboard.writeText(report); button.textContent = 'Diagnostics copied'; }
  catch { $('error-detail').textContent = report; $('error-detail').hidden = false; $('error-diagnostics').hidden = false; $('error-diagnostics').open = true; getSelection()?.selectAllChildren($('error-detail')); button.textContent = 'Selected: copy with Cmd+C'; }
  setTimeout(() => { button.textContent = 'Copy diagnostics'; }, 2500);
});
function showErrorFor(session, error, title = 'Run attempt interrupted') {
  const s = session.state, active = session === activeSession;
  session.vm.requestApiGaps?.()?.catch?.(() => {});   // the static API estimate is a section of the diagnostics: the Worker scans while the person reads the error
  const inventory = s.mode === 'apk' ? s.inventory : null;
  const raw = error?.message || String(error);
  const cause = causeOf(raw);
  const details = [...(inventory?.unsupportedFeatures || [])];
  if (cause !== raw || cause.length > 800) details.push('Call stack:\n' + raw);
  if (error.details) details.push(typeof error.details === 'string' ? error.details : JSON.stringify(error.details, null, 2));
  if (error.trace?.length) details.push('Last VM instructions:\n' + error.trace.slice(-40).join('\n'));
  s.errorReport = buildDiagnosticReport({ error, packageName: inventory?.packageName ?? s.fileName ?? 'APK', tolerateMissing: $('tolerate-missing')?.value ?? 'off', methodOverrides: overridesPanel.activeCount(), appModified: methodHooksPanel?.pluginCount() ?? 0, ignoredActivities: ignoredPanel.activeCount(), endpointMocks: mocksPanel.activeCount(), hostRedirects: hostMapPanel.activeLines(), build: document.querySelector?.('script[src*="app.js"]')?.src?.split('v=')[1] ?? '' }).text;
  appendTraceFor(session, `ERROR: ${raw}`);
  if (!active) return;
  $('error-title').textContent = /JNI|native method|native library/i.test(raw) ? 'Native execution limit' : title;
  if ($('error-reimport')) $('error-reimport').hidden = !s.reimportShelfId;   // an installed app that could not be opened: choose its APK again
  $('error-message').textContent = cause.length > 800 ? '…' + cause.slice(-800) : cause;
  $('error-detail').textContent = [...new Set(details)].join('\n');
  $('error-detail').hidden = !details.length;
  $('error-diagnostics').hidden = !details.length;
  $('error-diagnostics').open = false;
  $('error-panel').hidden = false;
  syncHomeButton();
  $('runtime-badge').className = 'runtime-badge';
  $('runtime-badge').innerHTML = '<span></span> INTERRUPTED';
  setStatus('Run attempt interrupted · real VM diagnostics', 'error');
}
function showError(error, title = 'Run attempt interrupted') { return showErrorFor(activeSession, error, title); }
/** A failure shown in the error window. `crash` (default: an app was started in this VM) means the app died: its window closes, the device shows the launcher with the app's
 *  icon, and the VM is detached from the page (no frame or later error of it reaches the screen; it stays alive only for the diagnostics of the error window). A tap on the icon
 *  reopens the APK in a fresh Worker (needsRestart). `crash: false` is a failure that leaves the app as it was (an ELF inspection, a saved app that could not be read). */
function reportAPKErrorFor(session, error, title, { crash = session?.state?.launchAttempted } = {}) {
  const s = session.state, active = session === activeSession;
  if (error?.code === 'debugger-paused') { if (active) setStatus('Paused in the debugger: the app\'s threads are suspended, so it takes no input now · resume (F8) to use the app'); appendTraceFor(session, `Refused while paused in the debugger: ${title ?? error.message}`); return; }   // not a failure of the app
  if (error?.details?.kind === 'process-exit' && error.details.status === 0 && s.mode === 'apk' && s.currentSource) { endAppProcessFor(session, 'The app ended its own process (System.exit(0)); tap its icon on the home screen to open it again in a new VM.'); return; }
  s.lastAPKError = { error, title }; s.needsRestart = !!s.currentSource;   // after a failure the VM may be stuck or half-dead: the next start reopens the APK in a fresh Worker
  s.pendingInputs.clear(); s.pendingFocus.length = 0; s.pendingComposeActions.length = 0; s.pendingScrolls.clear(); s.pendingPointers.length = 0; s.pendingScrollBys.clear();
  const c = session.dom('android-content'), w = session.dom('android-window-layer'); if (c) c.inert = true; if (w) w.inert = true;
  if (error.navigation) s.canGoBack = !!error.navigation.canGoBack;
  if (!session.vm.worker) { s.runtime = null; s.apkRunning = false; }
  if (crash && s.mode === 'apk' && s.currentSource) closeCrashedAppFor(session);
  if (s.mode === 'apk') showErrorFor(session, error, title);
  else appendTraceFor(session, `APK ERROR: ${error.message || error}`);
  if (active && crash && s.mode === 'apk' && s.currentSource) setStatus('The app stopped because of an error · tap its icon on the home screen to open it again', 'error');
  fleetUI?.syncSlotBar?.(session);
}
function reportAPKError(error, title, opts) { return reportAPKErrorFor(activeSession, error, title, opts); }
/** The app died (an uncaught exception, an unsupported API, the VM or its Worker lost): as Android does, its window goes and the launcher is on screen with the app's icon. */
function closeCrashedAppFor(session, note = 'The app was ended by the error; tap its icon on the home screen to open it again in a new VM.') {
  const s = session.state, active = session === activeSession;
  s.runtime = null; s.apkRunning = false; s.canGoBack = false; s.stickyError = false; s.viewSession++;   // the VM is detached: its frames and errors no longer reach the page
  session.dom('android-action-mode-layer')?.replaceChildren?.();
  if (active) { showScreenReady(null); showWarmup(null); orientationLock.reset(); $('preview-name').textContent = s.inventory?.packageName || s.currentSource?.name || 'App preview'; }
  session.taskSwitcher?.closed();
  appendTraceFor(session, note);
  fleetUI?.syncSlotBar?.(session);
}
function closeCrashedApp(note) { return closeCrashedAppFor(activeSession, note); }
/** The process behind the running app is gone with nothing more to show (System.exit, a force-stop, the recents card swiped away): the device goes to its launcher, the app's
 *  icon ready to open it again in a fresh VM (a new Worker: the old one is terminated, as a real process is once it exits). No error window — a device shows none either. */
function endAppProcessFor(session, note) {
  const s = session.state, active = session === activeSession;
  s.needsRestart = true; s.pendingInputs.clear(); s.pendingFocus.length = 0; s.pendingComposeActions.length = 0; s.pendingScrolls.clear(); s.pendingPointers.length = 0; s.pendingScrollBys.clear();
  session.vm.cancel(); if (active) hideError(); markLastRunEnded();   // ended on its own: the next visit must not report it as a run that stopped without warning
  closeCrashedAppFor(session, note);
  if (active) { setStatus('App ended · tap its icon on the home screen to open it again'); $('runtime-badge').className = 'runtime-badge'; $('runtime-badge').innerHTML = '<span></span> ENDED'; }
  fleetUI?.syncSlotBar?.(session);
}
function endAppProcess(note) { return endAppProcessFor(activeSession, note); }
/** The user threw the app away (its recents card dragged off, or the window flung up: src/task-switcher.js), or adb closed it (am force-stop): as when Android removes a
 *  task from the recents, the app's process is killed with no further callback. */
function dismissAppFor(session, by = 'by the user (swiped out of the recents)') {
  const s = session.state, active = session === activeSession;
  if (s.mode === 'apk' && s.currentSource && s.opening) {   // thrown away while it opened: the open ends with its VM, and the icon opens it again from the start
    cancelOperationFor(session); s.needsRestart = true; session.taskSwitcher?.closed();
    appendTraceFor(session, `The app was ended ${by} while it opened; tap its icon on the home screen to open it again in a new VM.`);
    if (active) { setStatus('App ended · tap its icon on the home screen to open it again'); $('runtime-badge').className = 'runtime-badge'; $('runtime-badge').innerHTML = '<span></span> ENDED'; }
    fleetUI?.syncSlotBar?.(session); return;
  }
  if (s.mode !== 'apk' || !s.currentSource || !s.runtime) return;
  endAppProcessFor(session, `The app was ended ${by}: its process was killed; tap its icon on the home screen to open it again in a new VM.`);
}
function dismissApp(by) { return dismissAppFor(activeSession, by); }
/** "Close" (or Esc) on the error window: the device is on screen again, its launcher with the app's icon focused (Enter reopens it). */
function dismissError() {
  if ($('error-panel').hidden) return;
  hideError(); state.lastAPKError = null; state.stickyError = false;
  if (state.mode === 'apk' && !state.apkRunning) taskSwitcher?.focusApp?.();   // the launcher was on screen under the window already
}
/** Whether the Home button in the preview bar has something to leave (an app in the foreground/recents, opening, or an error panel). */
function canGoHome(session = activeSession) {
  const errPanel = $('error-panel');
  if (session === activeSession && errPanel && !errPanel.hidden) return true;
  const mode = session?.taskSwitcher?.state?.();
  if (mode === 'foreground' || mode === 'overview' || mode === 'dragging') return true;
  return !!session?.state?.opening;
}
function syncHomeButton() {
  const button = $('home-button'); if (!button) return;
  button.setAttribute('aria-disabled', String(!canGoHome(activeSession)));
}
/** Home button / Alt+H: leaves the focused device's app for the launcher (keeping its data), or dismisses the error window. */
async function goHome(session = activeSession) {
  const errPanel = $('error-panel');
  if (session === activeSession && errPanel && !errPanel.hidden) { dismissError(); syncHomeButton(); return 'home'; }
  const result = await session?.taskSwitcher?.navigate?.('home');
  if (session === activeSession) syncHomeButton();
  return result;
}
// The opening of an app (the page's opening session): from the moment its APK is chosen (or its icon tapped) until the app's first frame, one screen and one clock.
const OPENING_MESSAGE = { read: 'Reading the APK…', open: 'Opening the activity…' };
function beginOpeningFor(session) { session.state.opening = { startedAt: performance.now(), stage: 'read' }; if (session === activeSession) { appInfo.render(); syncHomeButton(); } return session.state.opening; }
function beginOpening() { return beginOpeningFor(activeSession); }
function openingStageFor(session, stage) {
  const s = session.state; if (!s.opening) return; s.opening.stage = stage; const message = OPENING_MESSAGE[stage];
  setBootCaptionFor(session, message);
  if (session === activeSession) { $('operation-message').textContent = message; $('operation-progress').removeAttribute('value'); if (s.mode === 'apk') setStatus(message); }
}
function openingStage(stage) { return openingStageFor(activeSession, stage); }
/** The opening session `openSess` ended (the app's first frame, a failure, another APK): the status line and the starting window go as an operation's do. */
function endOpeningFor(session, openSess) {
  const s = session.state, active = session === activeSession;
  if (!openSess || s.opening !== openSess) return; s.opening = null;
  if (!s.busy) { clearInterval(s.operationTimer); if (active) $('operation-panel').hidden = true; }
  hideBootFor(session); if (active) { appInfo.render(); syncHomeButton(); } session.taskSwitcher?.opened?.();
  const palette = s.paletteAfterOpen; s.paletteAfterOpen = null; if (active && palette && palette === session.taskSwitcher?.icon?.()) appPalette.fromURL(palette);
  fleetUI?.syncSlotBar?.(session);
}
function endOpening(openSess) { return endOpeningFor(activeSession, openSess); }
/** The starting window goes at once, without its fade (the run it belonged to was ended). */
function dropBootFor(session) { const overlay = session.dom('boot-overlay'); clearTimeout(session.state.bootTimer); session.state.bootVisible = false; if (overlay) { overlay.hidden = true; overlay.classList.remove('fading', 'idle'); } }
function dropBoot() { return dropBootFor(activeSession); }
/** No app window on screen: the device shows its launcher. 'idle' (nothing opened yet), 'installing' (the package is being read) or 'installed' (tap the icon to start). */
function showDeviceHomeFor(session, mode = session.state.homeMode ?? 'idle', label = '') {
  if (!session?.taskSwitcher || !session?.deviceView) return;
  session.state.homeMode = mode; showDeviceFrameFor(session);
  session.taskSwitcher.home(mode, { label, key: mode === 'installed' ? session.state.inventory : null });
}
function showDeviceHome(mode, label) { return showDeviceHomeFor(activeSession, mode, label); }
/** The device on the stage with its system bars (the app's own bars once it draws). */
function showDeviceFrameFor(session) {
  const d = resolveDevice(session.deviceState.settings), buttons = d.navigation === 'buttons';
  if (!session.state.apkRunning) session.deviceView.renderSystemBars({ widthDp: d.widthDp, heightDp: d.heightDp, status: { height: 24, visible: true, color: 0, light: false }, nav: { mode: buttons ? 'buttons' : 'gesture', thickness: buttons ? 48 : 24, side: 'bottom', visible: true, color: 0, light: false }, contentFrame: { left: 0, top: 0, right: d.widthDp, bottom: d.heightDp } });
  const devEl = session.dom('android-device'); if (devEl) { devEl.hidden = false; devEl.inert = false; }
  if (session === activeSession) $('empty-preview').hidden = true;
}
function showDeviceFrame() { return showDeviceFrameFor(activeSession); }
/** The app's own icon on its starting window, like Android's splash screen (the Android mark while the package has none to show yet); one known only once the APK was read fades in. */
function showBootIconFor(session, url, { fade = true } = {}) {
  const overlay = session.dom('boot-overlay'), icon = session.dom('boot-app-icon'); if (!overlay || !icon) return;
  if (!url) { icon.hidden = true; icon.removeAttribute?.('src'); overlay.classList.remove('has-app-icon'); return; }
  if (icon.getAttribute?.('src') === url && !icon.hidden) return;
  icon.src = url; icon.hidden = false; overlay.classList.add('has-app-icon');
  if (fade) icon.animate?.([{ opacity: 0, transform: 'scale(.92)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
}
function setBootCaptionFor(session, text) { const caption = session.dom('boot-caption'); if (!caption) return; caption.textContent = text; caption.title = text; }
function showBootFor(session, caption) {
  const overlay = session.dom('boot-overlay'); if (!overlay) return;
  clearTimeout(session.state.bootTimer); setBootCaptionFor(session, caption); overlay.classList.remove('fading', 'idle'); overlay.hidden = false;
  const devEl = session.dom('android-device'); if (devEl) { devEl.hidden = false; devEl.inert = false; }
  showBootIconFor(session, session.taskSwitcher?.icon?.() ?? null, { fade: false });
  if (session === activeSession) $('empty-preview').hidden = true;
  session.state.bootVisible = true;
}
function showBoot(caption) { return showBootFor(activeSession, caption); }
function hideBootFor(session, { force = false } = {}) {
  const s = session.state, overlay = session.dom('boot-overlay'); if (!overlay || !s.bootVisible) return;
  if (!force && s.opening) return;
  const left = ['home', 'overview'].includes(session.taskSwitcher?.state?.());
  if (!force && left) { dropBootFor(session); return; }
  if (!force && s.currentSource && !s.apkRunning && !s.lastAPKError && s.mode === 'apk') { s.bootVisible = false; overlay.hidden = true; overlay.classList.remove('fading', 'idle'); showDeviceHomeFor(session, s.runtime ? 'installed' : s.homeMode); return; }
  s.bootVisible = false; overlay.classList.add('fading'); overlay.classList.remove('idle'); clearTimeout(s.bootTimer);
  s.bootTimer = setTimeout(() => { overlay.hidden = true; overlay.classList.remove('fading'); if (!s.apkRunning && s.mode === 'apk' && !['home', 'overview'].includes(session.taskSwitcher?.state?.())) showDeviceHomeFor(session); }, 380);
}
function hideBoot(opts) { return hideBootFor(activeSession, opts); }
function beginOperationFor(session, message) {
  const s = session.state, active = session === activeSession, token = ++s.operation;
  const started = s.opening?.startedAt ?? performance.now();
  s.operationMessage = message; s.operationStartedAt = started;
  setBusyFor(session, true);
  if (active) { $('operation-panel').hidden = false; $('operation-message').textContent = message; $('operation-progress').removeAttribute('value'); }
  const tick = () => { if (session === activeSession) $('operation-detail').textContent = `${Math.floor((performance.now() - started) / 1000)} s`; };
  clearInterval(s.operationTimer); tick();
  s.operationTimer = setInterval(tick, 1000);
  return token;
}
function beginOperation(message) { return beginOperationFor(activeSession, message); }
function finishOperationFor(session, token) {
  const s = session.state; if (token !== s.operation) return;
  s.operationMessage = ''; s.operationStartedAt = 0;
  clearInterval(s.operationTimer); hideBootFor(session); if (session === activeSession && !s.opening) $('operation-panel').hidden = true;
  s.abortController = null; setBusyFor(session, false);
  if (s.pendingInputs.size || s.pendingFocus.length || s.pendingComposeActions.length || s.pendingScrolls.size || s.pendingPointers.length || s.pendingScrollBys.size) session.deviceView?.flushPendingInputs?.();
}
function finishOperation(token) { return finishOperationFor(activeSession, token); }
/** Load timing per stage (shown under the inspection and in the execution log): the phases the Worker reports, from the first to the last. */
function notePhaseFor(session, phase) {
  const times = session.state.loadTimes; if (!times || times.done || !phase) return;
  const now = performance.now(), last = times.phases.at(-1);
  if (last && last.phase === phase) return;
  if (last) last.ms = Math.round(now - last.at);
  times.phases.push({ phase, at: now, ms: 0 });
}
const PHASE_LABEL = { image: 'load image', manifest: 'manifest', dex: 'code (DEX)', framework: 'framework', 'framework-resources': 'Android styles', resources: 'resources', 'resources-xml': 'layouts and XML', native: 'native libraries', core: 'VM core' };
/** The phases of a load as the line shows them: the Worker's own measurement when it sent one (loadTiming: the loader prepares resources while the DEX files expand and releases its
 *  progress reports together, so the intervals between the reports the page receives are not the phases' times), else those intervals. Phases without a label add up as "other". */
function loadPhaseParts(times) {
  const rows = times.workerPhases ?? times.phases.map(item => [item.phase, item.ms]), byLabel = new Map(); let other = 0;
  for (const [phase, ms] of rows) { if (!(ms > 0)) continue; const label = PHASE_LABEL[phase]; if (label) byLabel.set(label, (byLabel.get(label) ?? 0) + ms); else if (times.workerPhases) other += ms; }
  const parts = [...byLabel].map(([label, ms]) => `${label} ${ms} ms`); if (other > 0) parts.push(`other ${other} ms`);
  return parts;
}
/** "Loaded in 0.21 s (...)" and, once an Activity opened, "Activity opened in 1.14 s": two times, each of its own operation (a launch can come long after the load, or again). */
function showLoadTimes() {
  const times = state.loadTimes; if (!times) return;
  const seconds = ms => (ms / 1000).toFixed(2);
  let text = `Loaded in ${seconds(times.loadMs)} s (${[`file read ${times.readMs} ms`, ...loadPhaseParts(times)].join(' · ')})`;
  if (times.launchMs !== undefined) text += ` · Activity opened in ${seconds(times.launchMs)} s`;
  state.loadTimes.text = text; appInfo.render();
}
// ---- the open package: its line in the status bar (with the details on hover or focus), the Activity its icon opens ----
/** The Activity the launcher icon opens, per package: chosen in the Package window (src/package-modal.js), kept in localStorage across reloads (a per-viewer convenience: blocked
 *  storage keeps it for this page's life only); undefined: the manifest's own. An activity the APK no longer declares is ignored (launchActivity checks it). */
const LAUNCH_CHOICES_KEY = 'apkweb.launchChoices.v1';
const launchChoices = (() => {
  const map = new Map();
  try { const stored = JSON.parse(globalThis.localStorage?.getItem(LAUNCH_CHOICES_KEY) ?? '{}'); for (const [pkg, name] of Object.entries(stored ?? {})) if (typeof pkg === 'string' && typeof name === 'string') map.set(pkg, name); } catch { /* storage blocked or bad record: none */ }
  const save = () => { try { globalThis.localStorage?.setItem(LAUNCH_CHOICES_KEY, JSON.stringify(Object.fromEntries(map))); } catch { /* storage blocked: kept in memory */ } };
  return { get: key => map.get(key), has: key => map.has(key), set(key, value) { map.set(key, value); save(); return this; }, delete(key) { const had = map.delete(key); save(); return had; } };
})();
function launchActivity(inventory = state.inventory) {
  const chosen = inventory?.packageName ? launchChoices.get(inventory.packageName) : undefined;
  return chosen && (inventory.activities ?? []).some(activity => (typeof activity === 'string' ? activity : activity?.name) === chosen) ? chosen : undefined;
}
/** What the icon opens: the Package window's choice, else the manifest's launcher, else (no unique launcher, e.g. a build whose MAIN/LAUNCHER Activity is in another
 *  flavour) the first Activity the manifest declares, as the old launcher select did by showing that option first. undefined only for an APK with no Activity. */
function activityToLaunch(inventory = state.inventory) {
  const first = (inventory?.activities ?? []).map(activity => (typeof activity === 'string' ? activity : activity?.name)).find(Boolean);
  return launchActivity(inventory) ?? defaultActivity(inventory) ?? first ?? undefined;
}
/** The app's name as the launcher shows it (its label once the VM answered), else the package id, else the file name. */
function appLabel() {
  const known = state.launcherInfo, label = known?.inventory === state.inventory ? known?.info?.label : null;
  return label || state.inventory?.packageName || String(state.currentSource?.name ?? 'App').replace(/\.(apk|aab|apks|xapk|apkm)$/i, '');
}
/** "Launch" in the Package window: the choice is recorded for the package and the app opens again from zero with it, as the old select and "Reopen" did (reopenApp). */
function launchWith(name) {
  const inventory = state.inventory; if (!inventory?.packageName || !name) return;
  if (name === defaultActivity(inventory)) launchChoices.delete(inventory.packageName); else launchChoices.set(inventory.packageName, name);
  appendTrace(`Launch activity: ${name}${launchChoices.has(inventory.packageName) ? ' (chosen in the Package window)' : ' (the manifest\'s)'}`); appInfo.render();
  if (state.launchAttempted || state.needsRestart) reopenApp(); else runAPK();
}
function showPackageWindow() {
  const inventory = state.inventory; if (!inventory) return null;
  return openPackageModal({ modalHost, inventory, label: appLabel(), icon: taskSwitcher?.icon?.() ?? null, file: { name: state.currentSource?.name ?? null, bytes: state.currentFileBytes ?? null },
    current: activityToLaunch() ?? null, busy: () => state.busy || !!state.runStarting || !state.currentSource, onLaunch: launchWith });
}
/** The status bar's line about the open app ("Counter · loaded in 0.43 s") and its details on hover, focus or a tap (load times by phase, package, version, Activity, engine, ABI). */
const appInfo = (() => {
  const button = $('app-info'), panel = $('app-info-detail'), seconds = ms => `${(ms / 1000).toFixed(2)} s`;
  if (!button || !panel) return { render() {}, hide() {} };
  const row = (label, value, { sub = false, note = null } = {}) => { const line = document.createElement('div'); line.className = sub ? 'md-row md-sub' : 'md-row'; const a = document.createElement('span'), b = document.createElement('strong'); a.textContent = label; b.textContent = value; line.append(a, b); if (note) { const small = document.createElement('small'); small.textContent = note; line.append(small); } return line; };
  function fill() {
    const inventory = state.inventory, times = state.loadTimes, rows = [];
    rows.push(row(appLabel(), inventory?.manifestAttrs?.versionName ? `version ${inventory.manifestAttrs.versionName}` : ''));
    if (times?.done) {
      if (times.totalMs !== undefined) rows.push(row('Opened in', seconds(times.totalMs)));   // the whole open; how it split below
      rows.push(row(times.totalMs !== undefined ? 'APK read in' : 'Loaded in', seconds(times.loadMs)), row('file read', `${times.readMs} ms`, { sub: true }));
      for (const part of loadPhaseParts(times)) { const at = part.lastIndexOf(' ', part.length - 4); rows.push(row(part.slice(0, at), part.slice(at + 1), { sub: true })); }
      if (times.launchMs !== undefined) rows.push(row('Activity started in', seconds(times.launchMs)));
    }
    if (inventory?.packageName) rows.push(row('Package', inventory.packageName));
    if (inventory?.manifestAttrs?.versionCode !== undefined) rows.push(row('Version code', String(inventory.manifestAttrs.versionCode)));
    if (inventory?.usesSdk) rows.push(row('SDK', `min ${inventory.usesSdk.minSdkVersion ?? '—'} · target ${inventory.usesSdk.targetSdkVersion ?? inventory.usesSdk.minSdkVersion ?? '—'}`));
    const activity = activityToLaunch(inventory);
    if (activity) rows.push(row('Launch activity', activity.split('.').pop(), { note: launchActivity() ? `${activity} · chosen in the Package window` : activity }));
    if (state.loadedEngine) rows.push(row('Engine', state.loadedEngine === 'js' ? 'JavaScript VM' : state.realThreadsStatus?.active ? `WebAssembly core · real multithreading (${state.realThreadsStatus.workers} Workers + main, SharedArrayBuffer)` : 'WebAssembly core'));
    rows.push(row('Device ABI', state.runArm64 ? 'arm64-v8a, wasm32' : 'wasm32'));
    const abis = Object.keys(inventory?.nativeByABI ?? {}); if (abis.length) rows.push(row('APK ABIs', abis.sort().join(', ')));
    if (state.currentSource?.name) rows.push(row('File', state.currentFileBytes ? `${formatSize(state.currentFileBytes)}` : '—', { note: state.currentSource.name }));
    const hint = document.createElement('p'); hint.textContent = 'Hold the app\'s icon on the home screen for the Package window (activities, permissions, splits).';
    panel.replaceChildren(...rows, hint);
  }
  function place() {
    if (panel.hidden) return;
    const box = button.getBoundingClientRect(), width = panel.offsetWidth, height = panel.offsetHeight, margin = 8;
    const left = Math.max(margin, Math.min(innerWidth - width - margin, box.left)), above = box.top - height - 6;
    panel.style.left = `${Math.round(left)}px`; panel.style.top = `${Math.round(above >= margin ? above : box.bottom + 6)}px`;
  }
  let leaving = null, pinned = false;
  const show = on => { panel.hidden = !on; button.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) { fill(); place(); } else pinned = false; };
  const enter = () => { clearTimeout(leaving); show(true); }, leave = () => { if (pinned) return; clearTimeout(leaving); leaving = setTimeout(() => show(false), 150); };
  button.addEventListener('mouseenter', enter); button.addEventListener('mouseleave', leave); panel.addEventListener('mouseenter', enter); panel.addEventListener('mouseleave', leave);
  button.addEventListener('focus', enter); button.addEventListener('blur', () => { pinned = false; leave(); });
  button.addEventListener('click', () => { pinned = !pinned || panel.hidden; show(pinned); });   // a tap (touch) keeps it open until the next tap or Esc
  button.addEventListener('keydown', event => { if (event.key === 'Escape') { event.preventDefault(); pinned = false; show(false); } });
  window.addEventListener?.('resize', place); window.addEventListener?.('scroll', place, true);
  return {
    render() {
      const times = state.loadTimes;
      if (!state.inventory || !times?.done || state.opening) { button.hidden = true; show(false); return; }   // while the app opens the status line has its clock; the time comes once, for the whole open
      const text = `${appLabel()} · ${times.totalMs !== undefined ? `opened in ${seconds(times.totalMs)}` : times.launchMs !== undefined ? `opened in ${seconds(times.launchMs)}` : `loaded in ${seconds(times.loadMs)}`}`;   // one time: the whole open when it was one (APK read and Activity started), else what this run did
      button.hidden = false; button.querySelector('.app-info-text').textContent = text; button.setAttribute('aria-label', `${text}. Details on hover or focus.`); button.title = '';
      if (!panel.hidden) { fill(); place(); }
    },
    hide() { button.hidden = true; show(false); },
  };
})();
function onWorkerProgressFor(session, progress = {}) {
  const s = session.state, active = session === activeSession;
  notePhaseFor(session, progress.phase);
  const phases = { 'framework-resources': 'Loading original Android styles data', framework: 'Loading compiled AOSP code', manifest: 'Reading the manifest', dex: 'Inspecting DEX', native: 'Taking inventory of native libraries', complete: 'Inspection complete', launch: 'Trying to start the Activity', intent: 'Opening the link', click: 'Running DEX callback', back: 'Returning to the previous Activity', resources: 'Reading resources and XML layouts' };
  const message = `${phases[progress.phase] || 'Processing in the Worker'}${progress.filename ? ` · ${progress.filename}` : ''}`;
  if (s.opening) return;
  if (s.bootVisible) setBootCaptionFor(session, message);
  if (!active) return;
  $('operation-message').textContent = message;
  const bar = $('operation-progress');
  if (progress.total > 0) { bar.max = progress.total; bar.value = progress.completed || 0; }
  else bar.removeAttribute('value');
  if (s.mode === 'apk') setStatus(message);
}
function onWorkerProgress(progress) { return onWorkerProgressFor(activeSession, progress); }
function cancelOperationFor(session, { keepOpening = false, prewarm = true } = {}) {
  if (!session) return;
  const s = session.state, active = session === activeSession;
  ++s.operation; s.abortController?.abort(); session.vm.cancel();
  if (prewarm) setTimeout(() => session.vm.prewarm?.(), 0);
  s.apiGaps = null; if (active) pluginHost.vmChanged();
  s.viewSession++; resetWebViews(session); s.pendingInputs.clear(); s.pendingFocus.length = 0; s.pendingComposeActions.length = 0; s.pendingScrolls.clear(); s.pendingPointers.length = 0; s.pendingScrollBys.clear();
  s.runtime = null; s.apkRunning = false; s.canGoBack = false; s.lastAPKError = null; s._lastBadgeKey = null; s._lastActivityTitle = null; s._lastChromeAt = 0;
  clearInterval(s.operationTimer);
  if (!keepOpening) { if (active) $('operation-panel').hidden = true; s.opening = null; s.paletteAfterOpen = null; dropBootFor(session); s.homeMode = 'idle'; showDeviceHomeFor(session, 'idle'); }
  setBusyFor(session, false);
  if (active && s.mode === 'apk') { hideError(); setStatus('VM ended · reopen the APK to continue'); $('runtime-badge').className = 'runtime-badge'; $('runtime-badge').innerHTML = '<span></span> CANCELED'; }
  fleetUI?.syncSlotBar?.(session);
}
function cancelOperation(opts) { return cancelOperationFor(activeSession, opts); }
// ---- App data persistence (src/app-data-store.js): the toggle, the usage line and Clear storage.
function showAppData(info, session = activeSession) {
  if (session?.state) session.state.lastAppData = info ?? null;
  if (session !== activeSession) return;
  const element = $('app-data-usage'); if (!element) return;
  if (!info) { element.textContent = 'App data: open an APK to see usage.'; return; }
  const cap = formatSize(info.limitBytes ?? 0), used = `${formatSize(info.bytes ?? 0)} of ${cap} · ${info.files ?? 0} file(s)`;
  element.textContent = info.enabled === false ? (info.reason === 'disabled' ? `Persistence is off for this run · stored: ${used}` : info.reason === 'storage-error' ? `The stored app data could not be read (${info.error}): this run started without it and stores nothing` : 'Persistence is unavailable in this browser (no IndexedDB).')
    : info.error ? `App data: error while saving (${info.error}) · ${used}` : info.overLimit ? `App data over the limit: the write was refused and the last saved state was kept · ${used}` : `App data stored: ${used}${info.restoredFiles ? ` · ${info.restoredFiles} restored` : ''}`;
}
// ---- microG's device data (src/app-data-store.js attachDeviceData, src/microg-data-panel.js): the status line and "Clear microG data".
function showMicrogData(statuses, session = activeSession) {
  if (session?.state) session.state.lastMicrogData = statuses ?? null;
  if (session !== activeSession) return;
  const element = $('dev-microg-data-status'); if (element) element.textContent = microgDataText(statuses, { loadedMicrog: !!state.runtime && state.loadedMicrog === true });
}
// ---- "Add Google account (microG)" (src/microg-account-panel.js, src/account-sessions.js addAccountFromSettings): Settings > Accounts > Add, done by the device; microG's sign-in screen opens on it.
function accountUi(session = activeSession) { const s = session?.state ?? state; return s.microgAccount ??= { pending: false, outcome: null }; }   // on `state`: setBusy (above) runs before this part of the module
function microgAccountInputs(session = activeSession) { const s = session?.state ?? state; let settings = null; try { settings = (session?.deviceState ?? deviceState).settings; } catch { /* deviceState is created further down: setBusy may run first */ } return { busy: s.busy, running: !!s.runtime, loadedMicrog: s.loadedMicrog === true, checkin: settings?.microgServices?.checkin === true, relay: !!(settings && proxyInUse(settings).url) }; }
function showMicrogAccount(session = activeSession) {
  if (session !== activeSession) return;
  const inputs = microgAccountInputs(session), button = $('add-microg-account'), status = $('dev-microg-account-status');
  if (button) button.disabled = accountUi(session).pending || !canAddGoogleAccount(inputs);
  if (status) status.textContent = googleAccountText({ ...inputs, pending: accountUi(session).pending, outcome: accountUi(session).outcome });
}
$('add-microg-account')?.addEventListener('click', async () => {
  if (!canAddGoogleAccount(microgAccountInputs()) || accountUi().pending) return;
  try {
    const answer = await apkVM.addMicrogAccount();
    if (!answer?.started) { accountUi().outcome = { ok: false, error: answer?.reason === 'checkin-off' ? 'Device registration is off in microG' : 'microG is not running on this device' }; showMicrogAccount(); return; }
    accountUi().pending = true; accountUi().outcome = null; showMicrogAccount(); microgSettings.close();   // the sign-in screen is on the device: the dialog gets out of its way
    appendTrace('Add Google account (microG): microG\'s sign-in screen opens on the device (Settings > Accounts > Add account); the credentials typed there go to Google through the relay');
    setStatus('microG\'s sign-in screen is open on the device');
  } catch (error) { reportAPKError(error, 'Could not start Add Google account', { crash: false }); }
});
$('clear-microg-data')?.addEventListener('click', async () => {
  if (!canClearMicrogData({ busy: state.busy, running: !!state.runtime, loadedMicrog: state.loadedMicrog })) return;
  if (!await modalHost.ask({ title: 'Delete microG data?', message: 'Delete microG\'s stored data on this device (its device registration, Google accounts, settings and databases)? It is shared by every app opened with microG. The running app keeps going until the APK is reopened.', confirmLabel: 'Delete', danger: true })) return;
  try { const statuses = await apkVM.clearMicrogData(); showMicrogData(statuses); appendTrace('microG data deleted (stored device data of com.google.android.gms and com.android.vending); reopen the APK to start microG from scratch.'); setStatus('microG data deleted · reopen the APK to start microG from scratch'); }
  catch (error) { reportAPKError(error, 'Could not clear the microG data', { crash: false }); }
});
// Page plugins (docs/PLUGINS.md, src/plugin-host.js): each enabled plugin runs in its own Worker and only reads. With no plugin running nothing here does any work.
let pluginsPanel = null;
let mcpLink = null;
const modalHost = createModalHost();   // src/lab-modal.js: plugin screens (lab.modal) and "Expand" on a plugin card
const pluginModals = new Map();   // modal id -> { modal, pluginId }
/** What a plugin may do with the lab (src/plugin-host.js ACTION_METHODS): the page's own controls, which show in Controls and in the Logcat like the user's. */
let methodHooksPanel = null, codeTool = null;   // "App modified" (src/method-hooks-panel.js) and the Code tool (src/code-tool-loader.js): made with the Controls panels below
const debugActions = { code: (caller, args) => codeTool.actions.code(caller, args), debug: (caller, args) => codeTool.actions.debug(caller, args) };   // lab.code / lab.debug (src/debugger-plugin-actions.js, loaded on the first call): the Code browser's reads and edits, the page's debugger session
const pluginActions = {
  code: (plugin, args) => debugActions.code(plugin, args),
  debug: (plugin, args) => debugActions.debug(plugin, args),
  /** lab.hook / lab.unhook / lab.hooks (src/method-hooks.js): a method change chosen by the user, installed between two VM events and listed on the page as "App modified". */
  hook(plugin, spec) { if (!methodHooksPanel) throw Object.assign(new Error('lab.hook is not available here.'), { code: 'unsupported' }); return methodHooksPanel.add(plugin, spec); },
  unhook(plugin, { id }) { if (!methodHooksPanel) throw Object.assign(new Error('lab.unhook is not available here.'), { code: 'unsupported' }); return methodHooksPanel.remove(id, { owner: plugin.id }); },
  hooks(plugin, { all = false } = {}) { return methodHooksPanel ? methodHooksPanel.list({ owner: all ? null : plugin.id }) : []; },
  /** lab.adb: an adb command line run by the page's interpreter, as the adb terminal runs it (no files of the computer: a plugin runs in a sandboxed Worker). */
  async adb(plugin, { command = null, args = null } = {}) {
    const result = await runAdb(`extension ${plugin.name}`, Array.isArray(args) && args.length ? { args } : { command: String(command ?? '') });
    return { stdout: result.stdout, stderr: result.stderr, code: result.code, notes: result.notes ?? [], images: (result.images ?? []).map(image => ({ blob: image.blob, type: image.type })) };
  },
  async reload(plugin, { mode }) {
    if (!state.runtime || !state.apkRunning) throw Object.assign(new Error('No app is running to reload.'), { code: 'no-apk' });
    await reloadActivity(mode === 'reopen' ? 'reopen' : 'recreate'); const screen = await pluginHost.query('screen', {}).catch(() => null);
    return { mode: mode === 'reopen' ? 'reopen' : 'recreate', activity: screen?.activity ?? null };
  },
  mock(plugin, spec) {
    // a stable id per method + full URL (or the caller's own id), so two endpoints of one host never replace each other
    const hash = text => { let h = 0x811c9dc5; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
    const key = spec.id !== undefined && spec.id !== null && String(spec.id) ? String(spec.id).replace(/[^\w-]+/g, '-').slice(0, 24) : `${String(spec.method ?? 'ANY').toLowerCase()}-${hash(`${String(spec.method ?? 'ANY').toUpperCase()} ${spec.url ?? ''}`)}`, owner = String(plugin.id).replace(/[^\w-]+/g, '').slice(-10);
    const result = mocksPanel.upsert({ ...spec, id: `p${owner}-${key}`.slice(0, 40), name: spec.name ?? `extension ${plugin.name}`, enabled: spec.enabled !== false });
    if (result.errors.length) throw Object.assign(new Error(result.errors.map(error => error.message).join(' ')), { code: 'bad-args' });
    return { id: result.id };
  },
  unmock(plugin, { id }) { return { removed: mocksPanel.remove(String(id)) }; },
  /** lab.route / unroute / routes and a held request's decision (src/plugin-net-routes.js): the plugin's network routes, listed in the trace, the network log and the Resumo. */
  async route(plugin, args = {}) {
    if (args.op === 'add') return netRoutes.add(plugin, args);
    if (args.op === 'remove') return netRoutes.remove(plugin, args.id);
    if (args.op === 'list') return netRoutes.list(plugin.id);
    if (args.op === 'decide') return netRoutes.decide(plugin, args);
    throw Object.assign(new Error(`Unknown route operation: ${String(args.op).slice(0, 20)}`), { code: 'bad-args' });
  },

  /** lab.renderVariant (src/render-variant.js): one operation of the page like a click, so the user's input waits for it; nothing of the background instance is drawn here. */
  async renderVariant(plugin, options) {
    if (!state.runtime || !state.apkRunning) throw Object.assign(new Error('No app is running.'), { code: 'no-apk' });
    if (state.busy) throw Object.assign(new Error('The VM is busy with another operation; try again.'), { code: 'busy' });
    await flushPendingInputs(); if (state.busy) throw Object.assign(new Error('The VM is busy with another operation; try again.'), { code: 'busy' });
    const token = beginOperation(`Rendering a variant of the screen in the background (extension ${plugin.name})…`);
    try { return await state.runtime.renderVariant(options); } finally { finishOperation(token); }
  },
  mocks() { return mocksPanel.list(); },
  modal(plugin, args) {
    const entry = args.id ? pluginModals.get(String(args.id)) : null;
    if (args.op === 'open') {
      const modal = modalHost.open({ title: args.title || plugin.name, size: args.size, html: args.html ?? '', label: `extension ${plugin.name}`,
        onMessage: data => pluginHost.emit(plugin.id, 'modal', { id: modal.id, type: 'message', data }),
        onClose: reason => { pluginModals.delete(modal.id); pluginHost.emit(plugin.id, 'modal', { id: modal.id, type: 'closed', reason }); } });
      pluginModals.set(modal.id, { modal, pluginId: plugin.id }); return { id: modal.id };
    }
    if (!entry || entry.pluginId !== plugin.id) throw Object.assign(new Error('Modal closed or unknown.'), { code: 'not-found' });
    if (args.op === 'update') { if (args.title !== undefined) entry.modal.setTitle(args.title); if (args.size !== undefined) entry.modal.setSize(args.size); if (args.html !== undefined) entry.modal.setHtml(args.html); return { id: entry.modal.id }; }
    if (args.op === 'post') { entry.modal.post(args.data); return { id: entry.modal.id }; }
    if (args.op === 'close') { entry.modal.close('code'); return { id: entry.modal.id }; }
    throw Object.assign(new Error(`unknown op: ${args.op}`), { code: 'bad-args' });
  },
};
// Plugin side tabs (src/lab-side-tabs.js), the drag from a tab onto the device (src/lab-drag.js: positions from the screen's live rectangle) and scrolling a scrollable to
// a position or percentage through the app's own scroll paths (src/lab-scroll.js: the ScrollBy action / View.scrollBy the wheel uses).
const labDrag = createDragLayer({ elements: () => pluginHost.query('layoutBounds', { names: false }), getDevice: () => {
  const element = activeDom('android-screen'), frame = deviceState.bars?.contentFrame; if (!element || activeDom('android-device')?.hidden) return null;
  return { element, width: deviceState.bars?.widthDp ?? element.clientWidth, height: deviceState.bars?.heightDp ?? element.clientHeight, density: 1, origin: { x: frame?.left ?? 0, y: frame?.top ?? 0 } };
} });
const sideTabs = createSideTabHost({ drag: labDrag });
const labScroll = createLabScroll({ query: args => pluginHost.query('scrollState', args), elements: () => pluginHost.query('layoutBounds', { names: false }), views: () => flattenViews(state.lastSnapshot),
  async scrollBy(target, dx, dy) {
    if (target.kind === 'compose') deviceView.queueComposeAction(target.ownerViewId, target.nodeId, 'ScrollBy', [dx, dy]);
    else { const previous = state.pendingScrollBys.get(target.id) ?? { dx: 0, dy: 0 }; state.pendingScrollBys.set(target.id, { dx: previous.dx + dx, dy: previous.dy + dy }); }
    await flushPendingInputs();
  },
  async scrollToIndex(target, index) { deviceView.queueComposeAction(target.ownerViewId, target.nodeId, 'ScrollToIndex', [index]); await flushPendingInputs(); } });
// lab.highlight (src/lab-highlight.js): outlines around components a plugin named by id, over the device screen, matched again against every drawn frame
const labHighlights = createHighlightLayer({ root: () => activeDom('lab-highlight-layer'), getOrigin: () => { const frame = deviceState.bars?.contentFrame; return { x: frame?.left ?? 0, y: frame?.top ?? 0 }; },
  elements: () => state.lastSnapshot ? buildLayoutBoundsElements(null, state.lastSnapshot).map(layoutBoundsElementOut) : [] });
pluginActions.highlight = createHighlightAction(labHighlights);
// lab.on('frame') / lab.frame(), lab.track and lab.overlay (src/lab-overlays.js): where the device's screen is on the page, components followed frame by frame, and the plugin's
// HTML beside or over the device. The page's own geometry (the screen's rectangle and the elements of the drawn frame); nothing runs without overlays, tracks or listeners.
function deviceGeometry() {
  const screen = activeDom('android-screen'), device = activeDom('android-device'); if (!screen || !device || device.hidden || !screen.offsetWidth) return null;
  const bars = deviceState.bars;
  return frameGeometry({ rect: screen.getBoundingClientRect(), size: { width: screen.offsetWidth, height: screen.offsetHeight }, frame: bars?.contentFrame ?? null, viewport: { width: window.innerWidth, height: window.innerHeight }, orientation: bars?.orientation ?? null, visible: !$('preview-stage')?.hidden });
}
const labOverlays = createOverlayHost({ layer: () => $('lab-overlay-layer'), geometry: deviceGeometry, elements: () => state.lastSnapshot ? buildLayoutBoundsElements(null, state.lastSnapshot).map(layoutBoundsElementOut) : [], onFrame: geometry => pluginHost.frame(geometry) });
const overlayActions = createOverlayAction({ host: labOverlays, emit: (id, name, data) => pluginHost.emit(id, name, data) });
Object.assign(pluginActions, { overlay: overlayActions.overlay, track: overlayActions.track, frame: () => overlayActions.frame() ?? { visible: false, screen: null, window: null, scale: null, device: null, windowDp: null, viewport: { width: window.innerWidth, height: window.innerHeight }, orientation: null } });
/** lab.invoke (src/app-invoke.js): one of the app's methods on its main thread, as an operation of the page like a click (the user's input waits for it; it shows in the operation bar). */
pluginActions.invoke = async (plugin, args) => {
  if (!state.runtime || !state.apkRunning) throw Object.assign(new Error('No app is running: open an APK (it opens when loaded) or tap its icon on the home screen.'), { code: 'no-apk' });
  await flushPendingInputs(); await waitIdle(10000);
  if (state.busy || apkVM.pending) throw Object.assign(new Error('The VM is busy with another operation; try again.'), { code: 'busy' });
  const token = beginOperation(`Calling ${String(args.method ?? '').slice(0, 60)}() (extension ${plugin.name})…`);
  let reply;
  try { reply = await apkVM.invokeMethod({ handle: args.handle, className: args.className, method: args.method, signature: args.signature, args: Array.isArray(args.args) ? args.args : [] }); }
  finally { finishOperation(token); }
  if (reply.snapshot) renderSnapshot(reply.snapshot);
  const invocation = reply.invocation ?? {};
  if (invocation.error) throw Object.assign(new Error(invocation.error.message), { code: invocation.error.code ?? 'failed' });
  if (invocation.exception) { appendTrace(`Extension ${plugin.name}: ${invocation.method} threw ${invocation.exception.type}`); throw Object.assign(new Error(`${invocation.method} threw ${invocation.exception.type}${invocation.exception.message ? ': ' + invocation.exception.message : ''}`), { code: 'exception', exception: invocation.exception }); }
  appendTrace(`Extension ${plugin.name}: ${invocation.method} in ${invocation.ms} ms`);
  return invocation;
};
const labScrollCall = (method, args) => { if (!state.runtime || !state.apkRunning) throw Object.assign(new Error('No app is running: open an APK (it opens when loaded) or tap its icon on the home screen.'), { code: 'no-apk' }); return labScroll[method](args ?? {}); };
Object.assign(pluginActions, { tab: createTabAction({ tabs: sideTabs, emit: (id, event) => pluginHost.emit(id, 'tab', event) }), scrollTo: (plugin, args) => labScrollCall('scrollTo', args), scrollInfo: (plugin, args) => labScrollCall('info', args) });
/** The Compose semantics tree of the last frame was paced behind the screen (snapshot.composeSemanticsStale): the Worker answers a fresh snapshot, drawn like any other (the layer of controls follows it). */
async function freshenSemantics() {
  if (!state.runtime || !state.apkRunning || state.busy || typeof state.runtime.refreshSemantics !== 'function') return;
  const session = activeSession, token = session.state.operation; if (session.state.inputPromise) await session.state.inputPromise.catch(() => {});
  if (session.state.busy || token !== session.state.operation || activeSession !== session) return;
  const snapshot = await session.vm.refreshSemantics();
  if (snapshot && token === session.state.operation && activeSession === session && session.state.runtime) renderSnapshot(snapshot);
}
async function ensureRenderedFrame() {
  if (!state.runtime || !state.apkRunning) return state.lastSnapshot;
  if (!headlessForLoad() && state.lastSnapshot && !state.lastSnapshot.headless) return state.lastSnapshot;
  const session = activeSession, token = session.state.operation;
  if (session.state.inputPromise) await session.state.inputPromise.catch(() => {});
  if (token !== session.state.operation || activeSession !== session || !session.state.runtime || !session.state.apkRunning) return session.state.lastSnapshot;
  const full = await whenVmFree(() => session.state.runtime.renderFrame());
  if (full && token === session.state.operation && activeSession === session && session.state.runtime) renderSnapshot(full);
  return session.state.lastSnapshot;
}
const pluginHost = createPluginHost({ vm: apkVM, actions: pluginActions, freshen: freshenSemantics, getPackage: () => state.inventory?.packageName ?? null, captureImage: async request => { const snapshot = await ensureRenderedFrame(); return captureImage({ ...request, snapshot: snapshot ?? request.snapshot, getHost: id => state.viewElements.get(String(id)) ?? null }); }, onChange: id => { pluginsPanel?.changed(id); if (!pluginHost?.get?.(id)?.worker) { for (const [modalId, entry] of pluginModals) if (entry.pluginId === id) entry.modal.close('stopped'); sideTabs.closeOwner(id, 'stopped'); labHighlights.closeOwner(id); labOverlays.closeOwner(id); } }, onLogStreaming: () => { syncLogcatStreaming().catch(() => {}); }, onFrameWatch: on => labOverlays.setFrameWatch(on),
  onStopped: id => { netRoutes.removeOwner(id).catch(error => appendTrace(`Extension network routes of a stopped extension could not be removed: ${error?.message ?? error}`)); methodHooksPanel?.removeOwner(id).catch(error => appendTrace(`App modified: the changes of a stopped extension could not be removed: ${error?.message ?? error}`)); codeTool?.removeOwner(id).catch(() => {}); } });   // a plugin's session ended: its method changes, file edits and breakpoints go with it
window.apkLabPlugins = pluginHost;   // test and console access: .list(), .stats
window.apkLabVM = apkVM;   // test and console access: await apkLabVM.screenState() is the text Copy diagnostics copies
window.apkLabOpen = (url, name = String(url).split('/').pop()) => importSource({ name, url: new URL(url, location.href).href }, true);   // test and console access: open and run an APK by URL (scripts/capture-plugin-examples.mjs)
// The Worker streams Logcat lines while the Logcat panel is open or a running plugin listens to 'log'; opening the panel always asks again (it shows the ring's recent lines).
let logcatPanelOpen = false;
const adbLogcatWatchers = new Set();   // `adb logcat` without -d from adb on this computer (src/relay-adb.js): the lines reach the page only while one follows
let adbLogcatHold = 0, adbLogcatHoldTimer = null;   // `adb logcat -d` with the panel closed: the lines stream to the page for 30 s, then the Worker keeps them in its ring again
function syncLogcatStreaming(force = false, session = activeSession) {
  const wanted = logcatPanelOpen || pluginHost.wantsLogs || !!mcpLink?.connected || adbLogcatWatchers.size > 0 || Date.now() < adbLogcatHold;
  if (!session) return Promise.resolve();
  if (!force && wanted === session.state.logcatStreamingSent) return Promise.resolve();
  session.state.logcatStreamingSent = wanted;
  return session.vm.setLogcatStreaming(wanted);
}
const logcatPanel = createLogcatPanel({ root: $('logcat'), getPackage: () => state.inventory?.packageName ?? state.fileName ?? 'app', setStreaming: open => { logcatPanelOpen = !!open; return syncLogcatStreaming(!!open); }, keep: () => !!state.logcatStreamingSent });
logcatPanel.setStore(state.logcatStore, { total: state.logcatTotal });
const composeInspector = createComposeInspectorPanel({ root: $('compose-inspector'), inspect: () => apkVM.inspectCompose(), recompositions: { sync: on => apkVM.syncRecompositions(on), reset: () => apkVM.resetRecompositions() }, getSnapshot: () => state.apkRunning ? state.lastSnapshot : null, getHost: id => state.viewElements.get(String(id)) ?? null, getScreen: () => activeDom('android-screen'),
  domImage: async (element, canvas) => { await ensureRenderedFrame(); const host = state.viewElements.get(String(element.id)) ?? null; if (!drawnByDom(element, host)) return false; await renderDomElement(host, canvas, { limit: 720 }); return true; },   // an XML View the page draws with its DOM
  resourceNames: ids => adbDevice.resourceNames(ids) });
window.apkLabComposeInspector = composeInspector;   // test and console access: .state
const netlogPanel = createNetlogPanel({ openModal: options => modalHost.open(options), root: $('netlog'), getPackage: () => state.inventory?.packageName ?? state.fileName ?? 'app', getAllowedHosts: () => deviceState.settings.network.allowedHosts,
  allowHost: host => { if ($('dev-hosts-all').checked) return; $('dev-hosts').value = addAllowedHost($('dev-hosts').value, host); $('dev-hosts').dispatchEvent(new Event('input')); },
  // right click on a request: a mock of it (the dialog opens filled; nothing is saved until Save) or a host redirect rule with that origin
  createMock: entry => {
    const skip = new Set(['content-length', 'content-encoding', 'transfer-encoding', 'connection', 'keep-alive', 'date', 'set-cookie', 'vary', 'age', 'server', 'alt-svc', 'strict-transport-security']);
    let url = entry.url; try { const parsed = new URL(entry.url); url = `${parsed.origin}${parsed.pathname}`; } catch { /* kept as is */ }
    const headers = (entry.responseHeaders ?? []).filter(([name]) => !skip.has(String(name).toLowerCase())).map(([name, value]) => ({ name, value }));
    mocksPanel.openPrefilled({ name: `${entry.method} ${entry.host}${entry.path?.split('?')[0] ?? ''}${entry.responseBodyTruncated ? ' (body cut at 48 KB)' : ''}`.slice(0, 120), method: entry.method,
      url, status: entry.status ?? 200, reason: entry.reason ?? '', headers: headers.length ? headers : [{ name: 'Content-Type', value: entry.contentType ?? 'application/json' }], body: entry.responseBody ?? '' });
  },
  // "Ignore this endpoint" / "Ignore this host": a rule of Controls › Network › Blocked calls (src/blocked-calls.js); the same entry takes it off again
  blockCalls: { has: (scope, entry) => blockedPanel.has(scope, entry), toggle: (scope, entry) => { for (const id of ['control-panel', 'cp-sec-network']) { const section = $(id); if (section) section.open = true; } return blockedPanel.toggle(scope, entry); } },
  redirectHost: entry => {
    for (const id of ['control-panel', 'cp-sec-network']) { const section = $(id); if (section) section.open = true; }
    hostMapPanel.addRule(`${entry.scheme ? entry.scheme + '://' : ''}${entry.host}${entry.port && ![80, 443].includes(Number(entry.port)) ? ':' + entry.port : ''}`);
  } });
netlogPanel.setStore(state.netlogStore);
const harReplayPanel = createHarReplayPanel({ $, vm: apkVM, getNetlogEntries: () => netlogPanel.store.entries, getPackage: () => state.inventory?.packageName ?? state.fileName ?? 'app', trace: line => appendTrace(line) });
const netRoutes = createPluginNetRoutes({ vm: apkVM, deliver: (id, message) => pluginHost.routeMessage(id, message), record: text => appendTrace(text) });   // lab.route (src/plugin-net-routes.js)
window.apkLabNetlog = netlogPanel;   // test and console access: .store.entries
window.apkLabHarReplay = harReplayPanel;
window.apkLabLogcat = logcatPanel;   // test and console access: .store.entries
try { if (localStorage.getItem('apkweb.keepAppData') === '0') $('keep-app-data').checked = false; } catch { /* storage may be blocked */ }
$('keep-app-data')?.addEventListener('change', () => { try { localStorage.setItem('apkweb.keepAppData', $('keep-app-data').checked ? '1' : '0'); } catch { /* ignore */ } setStatus($('keep-app-data').checked ? 'App data will be kept from the next time the APK is opened.' : 'App data will not be read or written from the next time the APK is opened.'); });
$('clear-app-data')?.addEventListener('click', async () => {
  if (state.busy || !state.runtime) return;
  if (!await modalHost.ask({ title: 'Delete app data?', message: 'Delete all the data stored by this app (preferences, databases and files)? The app will be restarted.', confirmLabel: 'Delete', danger: true })) return;
  try { const info = await apkVM.clearAppData(); showAppData(info); appendTrace('App data deleted (like Settings > Apps > Clear storage).'); if (state.currentSource) await importSource(state.currentSource); setStatus('App data deleted · open the app again to start from scratch'); }
  catch (error) { reportAPKError(error, 'Could not clear the app data', { crash: false }); }
});
// Page hidden or closing: ask every running Worker to store app data right away (best effort).
document.addEventListener?.('visibilitychange', () => { if (document.visibilityState === 'hidden') for (const s of sessions) { s.vm.flushAppData?.(); s.vm.trimMemory?.({ aggressive: true }); } });
globalThis.addEventListener?.('pagehide', () => { for (const s of sessions) s.vm.flushAppData?.(); });
// Crash recorder: while an APK runs, the page keeps the latest state in localStorage every few seconds and marks the run as ended when the page goes away normally (pagehide). If the browser
// kills the tab (out of memory) none of that runs, so the next load finds a run that never ended and offers the last recorded state, which is all that survives such a crash.
const LAST_RUN_KEY = 'apkweb.lastRun';
const lastRunStore = { read() { try { return JSON.parse(globalThis.localStorage?.getItem(LAST_RUN_KEY) ?? 'null'); } catch { return null; } }, write(value) { try { globalThis.localStorage?.setItem(LAST_RUN_KEY, JSON.stringify(value)); } catch { /* storage full or blocked: the recorder is best effort */ } }, clear() { try { globalThis.localStorage?.removeItem(LAST_RUN_KEY); } catch { /* best effort */ } } };
let recorderSawWorker = false;   // only a page that ran a VM may close a record: a fresh page must leave a crashed run's record for showPreviousCrash
function recordLastRun() {
  if (!apkVM.worker) { if (recorderSawWorker) { recorderSawWorker = false; markLastRunEnded(); } return; }
  recorderSawWorker = true;   // the VM ended in a way the page knows about (Terminate, an error, a timeout): not a crash
  const health = state.lastVmHealth, beat = apkVM.lastHeartbeat, text = apkVM.lastScreenSnapshot?.text ?? null, heap = globalThis.performance?.memory;
  lastRunStore.write({ v: 1, ended: false, at: Date.now(), startedAt: state.runStartedAt ?? Date.now(), page: location.href.split('#')[0], package: state.inventory?.packageName ?? null, mode: state.mode,
    pageHeapMiB: heap ? Math.round(heap.usedJSHeapSize / 1048576) : null, pageHeapLimitMiB: heap ? Math.round(heap.jsHeapSizeLimit / 1048576) : null, deviceMemoryGiB: globalThis.navigator?.deviceMemory ?? null,
    vm: health ? { objects: health.liveObjects, limit: health.limit, collections: health.collections, gcMs: health.gcMs, lastEventMs: health.lastEventMs, oom: health.oomCount } : null,
    beat: beat ? { operation: beat.operation, thread: beat.thread, stack: (beat.stack ?? []).slice(0, 6), hostCall: beat.hostCall, events: beat.events, instructions: beat.instructions, queueDepth: beat.queueDepth, vm: beat.vm ?? null, ageMs: Date.now() - (apkVM.lastHeartbeat?.receivedAt ?? Date.now()) } : null,
    status: $('status-text')?.textContent ?? '', screen: text ? text.slice(0, 24000) : null });
}
function markLastRunEnded() { const last = lastRunStore.read(); if (last && last.ended === false) lastRunStore.write({ ...last, ended: true, endedAt: Date.now() }); }
{ const recorder = setInterval(recordLastRun, 3000); recorder?.unref?.(); }   // unref: a page has no use for it, and a test that loads this file must still be able to exit
globalThis.addEventListener?.('pagehide', () => { if (recorderSawWorker) markLastRunEnded(); });
function showPreviousCrash() {
  const last = lastRunStore.read(); if (!last || last.ended !== false || Date.now() - last.at > 24 * 3600 * 1000) return;
  const seconds = Math.round((last.at - last.startedAt) / 1000), lines = ['Last run interrupted without warning', `Package: ${last.package ?? '?'} · mode ${last.mode ?? '?'} · ran about ${seconds} s before the last record (${new Date(last.at).toLocaleString()}).`,
    last.pageHeapMiB != null ? `Page JS heap at the last record: ${last.pageHeapMiB} MiB of ${last.pageHeapLimitMiB} MiB (only Chrome reports it; the VM Worker is not counted).` : 'Page JS heap: unavailable in this browser.',
    last.deviceMemoryGiB != null ? `Device memory reported by the browser: ${last.deviceMemoryGiB} GiB.` : '',
    last.vm ? `VM: ${last.vm.objects} of ${last.vm.limit} live objects, ${last.vm.collections} collections (${last.vm.gcMs} ms), last event ${last.vm.lastEventMs} ms${last.vm.oom ? `, ${last.vm.oom} OutOfMemoryError` : ''}.` : '',
    last.beat ? `Last VM signal (${Math.round(last.beat.ageMs / 1000)} s before the record): ${last.beat.operation ?? 'no operation'}, thread ${last.beat.thread ?? '?'}, ${last.beat.stack.join(' < ') || 'no stack'}, host call: ${last.beat.hostCall ?? 'none'}, ${last.beat.events} events, ${last.beat.instructions} instructions, queue ${last.beat.queueDepth}.` : '',
    `Page status: ${last.status}`, 'Possible causes: the browser ended the tab for lack of memory (the most common), the tab was force-reloaded or the computer went to sleep. None of these raises an error inside the page.', last.screen ? `\n${last.screen}` : ''].filter(Boolean);
  const banner = document.createElement('div'); banner.className = 'crash-notice'; banner.setAttribute('role', 'alert');
  const text = document.createElement('span'); text.textContent = 'The last run stopped without warning (probably the browser ran out of memory).';
  const copy = document.createElement('button'); copy.type = 'button'; copy.textContent = 'Copy the last state';
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(lines.join('\n')); copy.textContent = 'Copied'; } catch { $('trace-output').textContent = lines.join('\n'); $('trace').open = true; copy.textContent = 'See the execution log'; } });
  const close = document.createElement('button'); close.type = 'button'; close.textContent = 'Dismiss'; close.addEventListener('click', () => { lastRunStore.clear(); banner.remove(); });
  banner.append(text, copy, close); document.body.prepend(banner);
}
showPreviousCrash();
function formatSize(size) {
  return size < 1024 * 1024 ? `${(size / 1024).toFixed(1)} KB` : `${(size / (1024 * 1024)).toFixed(2)} MB`;
}
/** The limits found in the file, under the drop zone (the package's details are in the home-screen icon's Package window). */
function showInventory(inventory) {
  const unsupported = inventory.unsupportedFeatures || [];
  $('unsupported-notice').hidden = !unsupported.length;
  $('unsupported-list').replaceChildren(...unsupported.map((item) => { const li = document.createElement('li'); li.textContent = item; return li; }));
}
async function importSourceFor(session, source, autoRun = false) {
  if (!session) return;
  const s = session.state, ds = session.deviceState, active = session === activeSession;
  const sameApp = s.currentSource === source, ongoing = autoRun ? null : s.opening, left = ['home', 'overview'].includes(session.taskSwitcher?.state?.());
  if (s.busy || s.runStarting) { cancelOperationFor(session, { keepOpening: !!ongoing }); s.runStarting = false; }
  s.reimportShelfId = null;
  s.currentSource = source; s.launchAttempted = false; s.lastAPKError = null; s.stickyError = false; s.needsRestart = false; s.viewSession++; resetWebViews(session);
  for (const id of ['android-content', 'android-window-layer', 'android-action-mode-layer']) for (const child of [...(session.dom(id)?.children || [])]) child.remove();
  s.viewElements.clear(); s.shadowElements.clear(); s.windowSurfaceElements.clear(); session.dom('android-window-layer')?.replaceChildren?.();
  s.composeElements.clear(); s.nativeOverlayElements.clear(); s.pendingInputs.clear(); s.pendingFocus.length = 0; s.pendingComposeActions.length = 0; s.pendingScrolls.clear(); s.pendingPointers.length = 0; s.pendingScrollBys.clear();
  session.glSurfaces.reset();
  if (active) {
    permissionsPanel?.detach(); filesPanel?.detach(); appDataPanel?.reset(); cameraLab?.detach(); microgEntriesPanel?.reset();
    overridesPanel?.detach(); methodHooksPanel?.vmEnded(); codeTool?.vmEnded(); ignoredPanel?.detach(); mocksPanel?.detach(); blockedPanel?.detach(); hostMapPanel?.resetHits();
    pluginHost.vmChanged(); orientationLock.reset();
    logcatPanel.reset(); netlogPanel.reset(); composeInspector.reset();
    if ($('memory-meter')) $('memory-meter').hidden = true;
    hideError();
  }
  s.logcatStore.clear(); s.logcatTotal = 0; s.netlogStore.clear();
  s.oomSeen = 0; s.lastVmHealth = null; s.lastSnapshot = null; s.errorReport = null; session.vm.lastHeartbeat = null; session.vm.lastScreenSnapshot = null;
  session.taskSwitcher?.reset(); if (active) { showClientCertState(); syncHomeButton(); switchMode('apk'); }
  s.runtime = null; s.inventory = null; s.apkRunning = false; s.canGoBack = false; s._lastBadgeKey = null; s._lastActivityTitle = null; s._lastChromeAt = 0;
  if (active) { $('empty-preview').querySelector('h2').textContent = 'Your app starts here.'; $('empty-preview').querySelector('p').innerHTML = emptyPreviewHint(); }
  const opening = autoRun ? beginOpeningFor(session) : ongoing;
  if (opening) opening.stage = 'read';
  const token = beginOperationFor(session, opening ? OPENING_MESSAGE.read : 'Reading the APK…');
  if (active) { $('unsupported-notice').hidden = true; $('preview-name').textContent = source.name; }
  if (opening) {
    if ((autoRun || !left) && session.taskSwitcher && session.deviceView) { showDeviceFrameFor(session); session.taskSwitcher.launching({ label: source.name, fresh: !sameApp }); }
    showBootFor(session, OPENING_MESSAGE.read); if (active) setStatus(OPENING_MESSAGE.read);
  } else showDeviceHomeFor(session, 'installing', source.name);
  s.shelfId = source.shelfId ?? null;
  const shelfJob = refreshShelf(), relayJob = refreshRelay();
  shelfJob.catch(() => {}); relayJob.catch(() => {});
  s.trace = []; appendTraceFor(session, `Opening ${source.name} in an isolated Web Worker (${session.label}). No upload.`);
  if (active) setStatus(opening ? OPENING_MESSAGE.read : 'Reading the APK…');
  try {
    let buffer; s.loadTimes = { startedAt: performance.now(), phases: [], readMs: 0, loadMs: 0 }; s.currentFileBytes = source.file?.size ?? null;
    if (active) appInfo.render();
    if (source.file) {
      if (source.file.size > 1024 * 1024 * 1024) throw new Error('The APK exceeds the 1 GiB limit.');
      buffer = source.file;
    } else {
      s.abortController = new AbortController();
      const response = await fetch(source.url, { cache: 'no-store', signal: s.abortController.signal });
      if (!response.ok) throw new Error(`Could not load the APK (HTTP ${response.status}).`);
      if (Number(response.headers.get('Content-Length')) > 1024 * 1024 * 1024) throw new Error('The APK exceeds the 1 GiB limit.');
      buffer = await response.arrayBuffer();
    }
    if (token !== s.operation) return;
    const apkByteLength = buffer instanceof Blob ? buffer.size : buffer.byteLength;
    if (apkByteLength > 1024 * 1024 * 1024) throw new Error('The APK exceeds the 1 GiB limit.');
    s.currentFileBytes = apkByteLength;
    s.loadTimes.readMs = Math.round(performance.now() - s.loadTimes.startedAt); s.loadTimes.loadStartedAt = performance.now();
    s.apiGaps = null;
    session.frameMeter.reset();
    await Promise.all([shelfJob, relayJob]); if (token !== s.operation) return;
    s.runProxy = proxyInUse(ds.settings); appendTraceFor(session, describeProxyForTrace(s.runProxy));
    s.runArm64 = ds.settings.arm64Native === true; s.runCustomIdentity = customIdentityForLoad(ds.settings);
    if (session === activeSession) { updateIdentityNote(ds.settings); updateCustomIdentityHint(ds.settings); }
    const engine = URL_ENGINE ?? ds.settings?.engine ?? DEFAULT_ENGINE;
    const realThreads = URL_REAL_THREADS !== null ? URL_REAL_THREADS : ds.settings?.realThreads === true;
    const result = await session.vm.load(buffer, {
      onProgress: progress => onWorkerProgressFor(session, progress),
      device: vmDevice(ds.settings),
      tolerateMissing: $('tolerate-missing')?.value ?? 'off',
      nativeVersionMismatch: $('native-version-mismatch')?.checked === true,
      strictCrash: $('strict-crash')?.checked === true,
      keepData: $('keep-app-data')?.checked !== false,
      storageDb: session.storageDb,
      memoryMiB: ds.settings.memoryMiB, eventSeconds: ds.settings.eventSeconds,
      motionRaster: params.get('raster') !== 'full',
      rasterScale: ds.settings.raster?.motionScale ?? 1, rasterNavigation: ds.settings.raster?.navigation === true, rasterSettled: ds.settings.raster?.stillScale ?? 1,
      logcatStreaming: session === activeSession ? logcatPanel.streaming : false,
      renderer: ds.settings.renderer ?? 'cpu', headlessRender: headlessForLoad(ds.settings), engine, coreMemory: ds.settings.coreMemory, realThreads,
      textScale: Math.min(4, Math.max(1, Math.ceil(globalThis.devicePixelRatio || 1))),
      arm64Native: ds.settings.arm64Native === true, arm64Translate: ds.settings.arm64Translate !== false, glesCpu: ds.settings.glesCpu === true,
      hardwareWindow: ds.settings.hardwareWindow !== false, schedulingOf25: ds.settings.schedulingOf25 === true, prepareFromLastRun: ds.settings.prepareFromLastRun !== false,
      microg: ds.settings.microg === true, microgServices: ds.settings.microgServices, customIdentity: s.runCustomIdentity, loadImage: ds.settings.loadImage === true, adsConfig: ds.settings.ads,
    });
    if (token !== s.operation) return;
    s.loadedEngine = engine; s.loadedRealThreads = realThreads; s.realThreadsStatus = result.realThreads ?? null;
    s.loadedMicrog = ds.settings.microg === true; s.loadedMemoryMiB = ds.settings.memoryMiB; s.loadedCoreMemory = { ...ds.settings.coreMemory };
    s.runtime = session.vm; s.inventory = result.inventory;
    showAppData(result.appData, session);
    showMicrogData(result.microgData ?? null, session);
    s.rendererStatus = result.renderer ?? null;
    s.adsState = result.adsState ?? null;
    if (session === activeSession) {
      showRealThreadsStatus(ds.settings); updateMicrogHint(ds.settings); showRendererStatus(result.renderer); updateVmMemoryHint();
      adsPanel.updateState(s.adsState);
    }
    {
      const times = s.loadTimes, last = times.phases.at(-1);
      if (last && !last.ms) last.ms = Math.round(performance.now() - last.at);
      times.loadMs = Math.round(performance.now() - times.startedAt); times.done = true; times.prepared = !!result.inventory.prepared;
      if (Array.isArray(result.loadTiming?.phases)) times.workerPhases = result.loadTiming.phases;
      if (session === activeSession) showLoadTimes();
      appendTraceFor(session, `Loaded in ${times.loadMs} ms: ${times.phases.filter(item => item.ms > 0).map(item => `${item.phase} ${item.ms} ms`).join(', ')}`);
    }
    if (session === activeSession) {
      cameraLab.attach();
      await Promise.all([
        permissionsPanel.attach(result.inventory),
        filesPanel.attach(),
        overridesPanel.attach(result.inventory),
        (async () => { await methodHooksPanel.attach(result.inventory); await codeTool.vmAttached(result.inventory); })(),
        ignoredPanel.attach(result.inventory),
        mocksPanel.attach(result.inventory),
        harReplayPanel.attach(),
        blockedPanel.attach(result.inventory),
        Promise.resolve(netRoutes.attach()).catch(error => appendTraceFor(session, `Extension network routes could not be applied: ${error?.message ?? error}`)),
      ]);
      pluginHost.vmChanged();
      if (logcatPanelOpen || pluginHost.wantsLogs) syncLogcatStreaming(true, session).catch(() => {});
      showInventory(result.inventory);
    }
    showDeviceHomeFor(session, 'installed');
    if (source.file && apkShelf) {
      const inventory = result.inventory;
      apkShelf.save({ name: source.name, packageName: inventory.packageName || null, blob: source.file, handle: source.handle ?? null, previousId: source.shelfId ?? null })
        .then(saved => { source.shelfId = saved.id; if (s.currentSource !== source) return; s.shelfId = saved.id; describeSavedApp(session); apkShelf.describe(saved.id, { activities: intentActivities(inventory) }).catch(() => {}); navigator.storage?.persist?.().catch(() => {}); },
          error => { if (s.currentSource === source) appendTraceFor(session, `Home screen: could not store the APK (${error?.message ?? error})`); })
        .then(() => refreshShelf());
    }
    appendTraceFor(session, `Package: ${result.inventory.packageName || '(not identified)'}`);
    if (session === activeSession && s.mode === 'apk') {
      if (!opening || result.inventory.unsupportedFeatures?.length) setStatus(result.inventory.unsupportedFeatures?.length ? 'File inspected · see the file limits' : autoRun ? 'Installed · opening the app…' : 'Installed · tap its icon on the home screen to open it', result.inventory.unsupportedFeatures?.length ? 'error' : '');
      $('runtime-badge').className = 'runtime-badge'; $('runtime-badge').innerHTML = `<span></span> ${result.inventory.unsupportedFeatures?.length ? 'FILE LIMIT' : 'INSPECTED'}`;
    }
    fleetUI?.syncSlotBar?.(session);
  } catch (error) {
    if (token !== s.operation) return;
    s.homeMode = 'idle'; if (session === activeSession) appInfo.render();
    if (source.shelfId) { s.reimportShelfId = source.shelfId; s.shelfId = null; await refreshShelf(); }
    endOpeningFor(session, opening); dropBootFor(session); showDeviceHomeFor(session, 'idle');
    reportAPKErrorFor(session, error, source.shelfId ? 'Could not open the installed app' : 'Could not inspect the APK', { crash: false });
  } finally { finishOperationFor(session, token); }
  if (token === s.operation && autoRun && s.runtime && !s.inventory?.unsupportedFeatures?.length) await runAPKFor(session);
  else if (autoRun) endOpeningFor(session, opening);
}
function importSource(source, autoRun = false) { return importSourceFor(activeSession, source, autoRun); }
/**
 * An Android App Bundle (.aab) chosen or dropped: the APK of its base module (src/aab-bundle.js, what bundletool's universal APK holds), as a File named .apk; an .apk is returned
 * as it is. What the conversion left out (other modules) is reported in the status line.
 */
async function bundleAsApk(file) {
  if (!/\.aab$/i.test(file.name)) return file;
  const { appBundleToApk } = await import('./aab-bundle.js?v=c3cc2e934d2f');
  const { bytes, notes } = appBundleToApk(new Uint8Array(await file.arrayBuffer()));
  if (notes.length) console.warn(`App Bundle ${file.name}: ${notes.join('; ')}`);
  return new File([bytes], file.name.replace(/\.aab$/i, '.apk'), { type: 'application/vnd.android.package-archive' });
}
async function chooseFileFor(session, file, handle = null) {
  if (!session) return;
  const s = session.state, replaces = s.pendingReplaceShelfId ?? null; s.pendingReplaceShelfId = null;
  if (!file) return;
  if (file.size > 1024 * 1024 * 1024) { if (session === activeSession) switchMode('apk'); showErrorFor(session, new Error('This lab limits APKs to 1 GiB. Choose a smaller file to continue.'), 'APK above the size limit'); return; }
  if (!/\.(apk|aab|apks|xapk|apkm)$/i.test(file.name)) { if (session === activeSession) switchMode('apk'); showErrorFor(session, new Error('Choose an .apk, .aab or a split-APK set (.apks / .xapk / .apkm).'), 'Invalid file format'); return; }
  let fileHandle = null; try { fileHandle = await handle; if (fileHandle?.kind !== 'file') fileHandle = null; } catch { fileHandle = null; }
  if (/\.aab$/i.test(file.name)) {
    try { file = await bundleAsApk(file); } catch (error) { if (session === activeSession) switchMode('apk'); showErrorFor(session, error, 'This App Bundle could not be converted'); return; }
    fileHandle = null;
  }
  await importSourceFor(session, { file, name: file.name, handle: fileHandle, ...(replaces ? { shelfId: replaces } : {}) }, true);
}
function chooseFile(file, handle = null) { return chooseFileFor(activeSession, file, handle); }
// Memory readout in the status bar: the memory in use (the Worker's measured memory plus, where the browser exposes it, the page's JS heap) and a bar of live VM objects against the
// object budget (the OutOfMemoryError threshold); the parts are in the hover panel (src/worker-memory.js memorySummary).
// One line with the total in use (Worker + page) and the Java heap bar; the details are a panel shown while the pointer is over the line (or it has the keyboard focus), redrawn
// with every new reading and every second while open, so the page heap moves live (src/worker-memory.js memorySummary).
const memoryView = { health: null, timer: null };
const pageHeap = () => globalThis.performance?.memory?.usedJSHeapSize ?? null;
function updateMemoryMeter(health) {
  const meter = $('memory-meter'); if (!meter || !health || !Number.isFinite(health.liveObjects) || !health.limit) return;
  memoryView.health = health;
  const summary = memorySummary(health, pageHeap());
  meter.hidden = false; meter.dataset.level = summary.level; meter.style.setProperty('--fill', `${Math.round(summary.ratio * 100)}%`);
  const bar = meter.querySelector('i'); if (bar) bar.hidden = !summary.limited;   // the bar is the Java objects against a fixed budget: the WebAssembly core has none
  const text = meter.querySelector('.memory-text'); if (text) text.textContent = summary.text;
  meter.setAttribute('aria-label', `${summary.text}. Details on hover or focus.`);
  if (!$('memory-detail')?.hidden) renderMemoryDetail(summary);
}
function renderMemoryDetail(summary = memoryView.health ? memorySummary(memoryView.health, pageHeap()) : null) {
  const panel = $('memory-detail'); if (!panel || !summary) return;
  const rows = summary.rows.map(row => {
    const line = document.createElement('div'); line.className = row.indent ? 'md-row md-sub' : 'md-row';
    const label = document.createElement('span'); label.textContent = row.label;
    const value = document.createElement('strong'); value.textContent = row.value;
    line.append(label, value);
    if (row.sub) { const sub = document.createElement('small'); sub.textContent = row.sub; line.append(sub); }
    return line;
  });
  const notes = summary.notes.map(note => { const p = document.createElement('p'); p.textContent = note; return p; });
  const live = document.createElement('p'); live.className = 'md-live'; live.textContent = `Live · ${new Date().toLocaleTimeString()}`;
  panel.replaceChildren(...rows, ...notes, live);
}
function placeMemoryDetail() {
  const meter = $('memory-meter'), panel = $('memory-detail'); if (!meter || !panel || panel.hidden) return;
  const box = meter.getBoundingClientRect(), width = panel.offsetWidth, height = panel.offsetHeight, margin = 8;
  const left = Math.max(margin, Math.min(innerWidth - width - margin, box.right - width)), above = box.top - height - 6;
  panel.style.left = `${Math.round(left)}px`; panel.style.top = `${Math.round(above >= margin ? above : box.bottom + 6)}px`;
}
function showMemoryDetail(on) {
  const panel = $('memory-detail'); if (!panel || !memoryView.health) return;
  clearInterval(memoryView.timer); memoryView.timer = null;
  panel.hidden = !on; if (!on) return;
  renderMemoryDetail(); placeMemoryDetail();
  memoryView.timer = setInterval(() => { if (panel.hidden) { clearInterval(memoryView.timer); memoryView.timer = null; return; } renderMemoryDetail(); placeMemoryDetail(); }, 1000);
}
{
  const meter = $('memory-meter'), panel = $('memory-detail');
  if (meter && panel) {
    let leaving = null;
    const enter = () => { clearTimeout(leaving); showMemoryDetail(true); }, leave = () => { clearTimeout(leaving); leaving = setTimeout(() => showMemoryDetail(false), 150); };
    meter.addEventListener('mouseenter', enter); meter.addEventListener('mouseleave', leave); panel.addEventListener('mouseenter', enter); panel.addEventListener('mouseleave', leave);   // the panel can be reached to select its text
    meter.addEventListener('focus', enter); meter.addEventListener('blur', leave);
    meter.addEventListener('keydown', event => { if (event.key === 'Escape') showMemoryDetail(false); });
    window.addEventListener?.('resize', placeMemoryDetail); window.addEventListener?.('scroll', placeMemoryDetail, true);
  }
}
// "Show layout bounds": page overlay over the device screen, redrawn only when a snapshot is drawn or the option changes.
function redrawLayoutBoundsFor(session = activeSession) {
  if (!session) return;
  if (session === activeSession) { labHighlights.refresh(); labOverlays.refresh(); }
  const canvas = session.dom('layout-bounds-canvas'); if (!canvas) return;
  session.vm.syncLayoutBounds?.(!!session.deviceState.settings.layoutBounds);
  const s = session.state, ds = session.deviceState, on = !!ds.settings.layoutBounds && !!s.lastSnapshot;
  canvas.hidden = !on; if (!on) return;
  const screen = session.dom('android-screen'), frame = ds.bars?.contentFrame, width = screen.clientWidth || ds.bars?.widthDp || 411, height = screen.clientHeight || ds.bars?.heightDp || 914;
  drawLayoutBounds(canvas, layoutBoundsRects(s.lastSnapshot, { origin: { x: frame?.left ?? 0, y: frame?.top ?? 0 } }), width, height, { density: s.lastSnapshot.density ?? 1 });
}
function redrawLayoutBounds() { return redrawLayoutBoundsFor(activeSession); }
// "Show frame rate": per-session FPS meter & overlay canvas.
function drawFrameGraphNowFor(session) {
  if (!session) return;
  session.frameGraphDraw = 0;
  const canvas = session.dom('frame-graph-canvas'), screen = session.dom('android-screen');
  if (!canvas || !screen || !session.frameMeter.enabled) return;
  const ds = session.deviceState, width = screen.clientWidth || ds.bars?.widthDp || 411, height = screen.clientHeight || ds.bars?.heightDp || 914;
  drawFrameGraph(canvas, session.frameMeter, { width, height, top: (ds.settings.statusBarHeightDp ?? 24) + 4 });
}
function attachFrameMeter(session) {
  session.frameMeter.onChange = () => {
    if (!session.frameGraphDraw) session.frameGraphDraw = (globalThis.requestAnimationFrame ?? (callback => setTimeout(callback, 16)))(() => drawFrameGraphNowFor(session));
  };
}
attachFrameMeter(primarySession);
window.apkLabFrameMeter = frameMeter;   // read-only access for the checks that drive the page (scripts/validation)
function syncFrameGraphFor(session = activeSession) {
  if (!session) return;
  const on = !!session.deviceState.settings.frameGraph, canvas = session.dom('frame-graph-canvas');
  session.vm.syncFrameTiming?.(on);
  if (on === session.frameMeter.enabled) return;
  session.frameMeter.setEnabled(on); if (canvas) canvas.hidden = !on;
  if (on) { session.frameGraphTimer = setInterval(() => session.frameMeter.sample(), SAMPLE_MS); session.frameMeter.onChange(); }
  else { clearInterval(session.frameGraphTimer); session.frameGraphTimer = null; if (session.frameGraphDraw) { (globalThis.cancelAnimationFrame ?? clearTimeout)(session.frameGraphDraw); session.frameGraphDraw = 0; } canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height); }
}
function syncFrameGraph() { return syncFrameGraphFor(activeSession); }

const permissionsPanel = createPermissionsPanel({ $, vm: apkVM, location: { get: () => deviceState.settings.location, set: block => { deviceState.settings = { ...deviceState.settings, location: block }; fleetStore.saveSettings(activeSession.profileId, deviceState.settings); } } });
const filesPanel = createSharedFilesPanel({ $, vm: apkVM });   // "Device files": the shared storage the file pickers and MediaStore read (src/shared-files-panel.js)
// "App data": the app's SharedPreferences and SQLite databases, viewed and edited in modals (src/app-data-panel.js, src/app-storage.js); read when the section is opened and after a run
const appDataPanel = createAppDataPanel({ $, vm: apkVM, modals: modalHost, ready: () => !!state.runtime && state.launchAttempted && !state.busy, render: snapshot => renderSnapshot(snapshot) });
$('cp-sec-data')?.addEventListener('toggle', () => { if ($('cp-sec-data').open) appDataPanel.refresh(); });
const cameraLab = createCameraLab({ $, vm: apkVM });   // the device's cameras: source, frames for the VM, the camera screen of the capture Intents
const overridesPanel = createOverridesPanel({ $, vm: apkVM });
methodHooksPanel = createMethodHooksPanel({ $, vm: apkVM, trace: appendTrace, removePageRow: key => overridesPanel.removeKey(key), getPackage: () => state.inventory?.packageName ?? null, removeFile: path => codeTool.revertFile(path) });
const debugPausedView = {   // "Paused in the debugger": the preview bar's chip, the device's cover (it takes no input meanwhile) and the status bar
  last: null,
  paused(info) {
    const chip = $('debug-paused'), cover = activeDom('debug-paused-overlay'), key = info ? `${info.where}|${info.thread}|${info.reason}` : null;
    if (key === this.last) return; const was = this.last; this.last = key;
    if (chip) { chip.hidden = !info; if (info) { chip.textContent = `Paused · ${info.where}`; chip.title = `Paused in the debugger (${info.reason}, thread ${info.thread}): the app's threads are suspended. Open the Code tool; F8 resumes.`; } }
    if (cover) { cover.hidden = !info; const where = cover.querySelector('.dpo-where'); if (where && info) where.textContent = `${info.where} · ${info.reason}`; }
    if (info) setStatus(`Paused in the debugger at ${info.where} (${info.reason}) · the app's threads are suspended; F8 or Resume goes on`);
    else if (was) setStatus(state.apkRunning ? 'Resumed: the app runs again' : 'Debugger: nothing paused');
    this.resume = info?.resume ?? null;
  },
};
activeDom('debug-paused-overlay')?.querySelector('.dpo-resume')?.addEventListener('click', () => debugPausedView.resume?.());
$('debug-paused')?.addEventListener('click', () => { const tool = $('code-browser'); if (tool) { tool.open = true; tool.scrollIntoView?.({ block: 'nearest' }); } });
// The Code tool (docs/CODE-BROWSER.md) and the debugger: nothing of them is fetched or runs until the Code tab opens, a plugin / MCP / the console calls code.* or debug.*, or
// an APK with saved breakpoints opens (src/code-tool-loader.js). With the tab closed a session someone attached keeps working (pauses show here and flag or open the tab).
codeTool = createCodeTool({ root: $('code-browser'), vm: apkVM, hooks: methodHooksPanel, trace: appendTrace, getInventory: () => state.inventory ?? null, page: debugPausedView });
window.apkLabCodeBrowser = codeTool.browserApi;   // the Code browser's API (src/code-browser-api.js, docs/CODE-BROWSER.md): open, reveal, gutter clicks, markers, selection
window.apkLabDebugger = codeTool.debugger;   // test and console access: .state(), .breakpoints(), await .setBreakpoint({ className, line })
window.apkLabMethodHooks = methodHooksPanel;   // test and console access: .list(), .summary()
const microgEntriesPanel = createMicrogEntriesPanel({ $, vm: apkVM });
// "microG services" (src/microg-services-panel.js): each switch is a device setting, saved, recorded in the trace and, with a running microG, applied to it at once.
const microgServicesPanel = createMicrogServicesPanel({ $, onChange: services => {
  const before = deviceState.settings.microgServices ?? {};
  for (const service of MICROG_SERVICES) if ((before[service.id] === true) !== services[service.id]) appendTrace(`microG service ${service.label} turned ${services[service.id] ? `on: microG talks to ${service.who} (${service.hosts.join(', ')})` : 'off'} (Device > microG services)`);
  applyDeviceSettings({ ...readDevicePanel(), microgServices: services });
  if (apkVM.worker && state.loadedMicrog === true) apkVM.setMicrogServices(services).then(current => microgServicesPanel.update(current, true), () => {});
  showMicrogAccount();
} });
// "microG settings…" (src/microg-settings-dialog.js): the microG blocks above move into a tabbed dialog while it is open, and back.
const microgSettings = createMicrogSettingsDialog({ $, modalHost, overview: () => {
  const on = deviceState.settings?.microg === true, running = !!state.runtime && state.loadedMicrog !== undefined;
  if (!on) return 'With microG is off (Controls › Device › Google services): these settings are saved and apply once it is on and the APK is reopened.';
  return running && state.loadedMicrog !== true ? 'With microG is on, but the open APK runs without it: reopen the APK to apply.' : 'With microG is on.';
} });
window.apkLabMicrogSettings = microgSettings;   // test and console access: .open(tab), .close(), .isOpen
// Appearance > Orientation (src/orientation-lock.js): disabled, saying why, while the Activity on top fixes its orientation (snapshot.orientationLock).
const orientationLock = createOrientationLock({ $ });
const ignoredPanel = createIgnoredActivitiesPanel({ $, vm: apkVM });
pluginsPanel = createPluginsPanel({ $, host: pluginHost, modals: modalHost, toolbarRoot: $('plugin-toolbar'), onPower: level => apkVM.setPluginPower(level).catch(() => {}) });
// The extension store (src/extension-store.js): the examples of plugins.html#exemplos, added to the list above in one click (the panel's own save); opened from the top bar
// and from Controls › Extensions. Each addition is recorded in the trace.
const extensionStore = createExtensionStore({ modals: modalHost, panel: { list: () => pluginsPanel.list(), open: (plugin, opener) => pluginsPanel.open(plugin, opener),
  save: spec => { const saved = pluginsPanel.save(spec); appendTrace(`Extension store: added "${saved.plugin.name}"${saved.plugin.enabled ? '' : ' (off, to edit)'}`); return saved; } },
  onAdded: () => { const output = $('plugins-output'); if (output) output.open = true; } });
for (const id of ['ext-store-open', 'pl-store']) $(id)?.addEventListener('click', event => extensionStore.open(event.currentTarget));
// "Plugin power": the Worker's serving numbers (served, VM time, deferred, rejected, longest) next to the level, every 2 s while a plugin runs (src/plugin-power.js)
{ const powerStatus = setInterval(() => { if (document.hidden || !pluginHost.runningCount || !apkVM.worker) return; apkVM.pluginPowerStatus().then(status => { pluginHost.setWorkerStats(status); pluginsPanel.showPowerStats(status); }, () => {}); }, 2000); powerStatus?.unref?.(); }   // unref, as the last-run recorder: a test that loads this file must still exit. toolbarRoot: lab.button({ placement: 'toolbar' }) in the preview bar
// "MCP" (src/mcp-link.js, src/mcp-tools.js, scripts/lab-mcp.mjs): an MCP client on this machine uses this page through the local bridge; off until Connect
const MCP_KEY = 'apkweb-mcp-v1';
const mcpCaller = { id: 'mcp', name: 'MCP' };
/** Input for the MCP client through the page's own input paths (src/device-view.js): a tap on Compose content is a real touch (MotionEvents through the window), a View
 * is clicked like a mouse click on it, text goes in through the keyboard path (Compose: the field is focused, then select-all and one commitText per character on its
 * InputConnection, like Android's soft keyboard; SetText only when the field has no InputConnection) or the field's input (View), scrolling by the ScrollBy action (Compose) or the View's scroll. */
const mcpInput = {
  async target(args) {
    if (!state.runtime || !state.apkRunning) throw Object.assign(new Error('No app is running: open an APK (it opens when loaded) or tap its icon on the home screen.'), { code: 'no-apk' });
    const elements = await pluginHost.query('layoutBounds', { names: false }), wanted = args.text ? String(args.text).toLowerCase() : null;
    const textOf = element => [...(element.texts ?? []), element.editableText ?? '', ...(element.contentDescriptions ?? [])].join(' ').toLowerCase();
    let element = null;
    if (args.element_key) element = elements.find(item => item.key === String(args.element_key)) ?? null;
    else if (args.test_tag || wanted) {
      const matches = elements.filter(item => (!args.test_tag || item.testTag === String(args.test_tag)) && (!wanted || textOf(item).includes(wanted)));
      element = matches.find(item => item.actions?.includes('OnClick')) ?? matches[0] ?? null;   // the clickable one first (a Button and its inner Text share the text)
    }
    if ((args.element_key || args.test_tag || wanted) && !element) throw Object.assign(new Error(`No component on screen with ${args.element_key ? `key ${args.element_key}` : [args.test_tag ? `testTag "${args.test_tag}"` : '', wanted ? `text "${args.text}"` : ''].filter(Boolean).join(' and ')} (see layout_bounds).`), { code: 'not-found' });
    const point = element?.bounds ? { x: (element.bounds.left + element.bounds.right) / 2, y: (element.bounds.top + element.bounds.bottom) / 2 } : Number.isFinite(args.x) && Number.isFinite(args.y) ? { x: args.x, y: args.y } : null;
    return { element, point, elements };
  },
  views() { return flattenViews(state.lastSnapshot).filter(view => view.visible && view.bounds); },
  ownerAt(point) { return this.views().filter(view => view.compose && point.x >= view.bounds.left && point.x < view.bounds.right && point.y >= view.bounds.top && point.y < view.bounds.bottom).at(-1) ?? null; },
  async tap(args) {
    const { element, point } = await this.target(args); if (!point) throw Object.assign(new Error('Say where to tap: test_tag, text, element_key or x and y.'), { code: 'bad-args' });
    const owner = element?.kind === 'view' ? null : this.ownerAt(point);
    if (owner) {   // a real touch: DOWN and UP at the point, in the Compose owner's coordinates (as the page's pointer handler sends them)
      const x = point.x - owner.bounds.left, y = point.y - owner.bounds.top, t = performance.now();
      state.pendingPointers.push({ ownerViewId: owner.id, action: 0, x, y, t }, { ownerViewId: owner.id, action: 1, x, y, t: t + 60 }); await flushPendingInputs();
      return { via: 'touch', element: element?.name ?? null, x: Math.round(point.x), y: Math.round(point.y) };
    }
    const view = element?.kind === 'view' ? { id: element.id } : this.views().filter(item => item.clickable && point.x >= item.bounds.left && point.x < item.bounds.right && point.y >= item.bounds.top && point.y < item.bounds.bottom).sort((a, b) => b.depth - a.depth)[0];
    if (!view) throw Object.assign(new Error('Nothing clickable at that point.'), { code: 'not-found' });
    await clickView(view.id); return { via: 'click on the View', element: element?.name ?? null, id: view.id };
  },
  async type(args) {
    const { element } = await this.target(args); if (!element) throw Object.assign(new Error('Say which field to type in: test_tag, text or element_key.'), { code: 'bad-args' });
    const text = String(args.value ?? '');
    if (element.kind === 'compose') {
      if (!element.actions?.includes('SetText')) throw Object.assign(new Error(`${element.name} is not a text field (no SetText action).`), { code: 'bad-args' });
      const [, owner, node] = String(element.key).split(':'), ownerId = Number(owner), nodeId = Number(node), fallbacks = state.imeFallbacks ?? 0;
      if (element.actions.includes('RequestFocus')) deviceView.queueComposeAction(ownerId, nodeId, 'RequestFocus');   // the field gains focus first: that starts its input session
      // replace the whole text as a person would: select all, then type character by character (each key carries the SetText fallback the field would get without a connection)
      const characters = [...text], ops = [{ kind: 'selectAll', fallbackText: null }, ...(characters.length ? characters.map((character, index) => ({ kind: 'commit', text: character, fallbackText: characters.slice(0, index + 1).join('') })) : [{ kind: 'deleteBackward', fallbackText: '' }])];
      deviceView.queueComposeAction(ownerId, nodeId, 'ime', ops); await flushPendingInputs();
      return { element: element.name, value: text, via: (state.imeFallbacks ?? 0) > fallbacks ? 'SetText (the field has no InputConnection; see the execution log)' : 'keyboard (InputConnection)' };
    } else { state.pendingInputs.set(element.id, text); await flushPendingInputs(); }
    return { element: element.name, value: text };
  },
  async scroll(args) {
    const { element, point, elements } = await this.target(args), dx = Number(args.dx ?? 0), dy = Number(args.dy ?? 400);
    const inside = (outer, p) => outer.bounds && p && p.x >= outer.bounds.left && p.x <= outer.bounds.right && p.y >= outer.bounds.top && p.y <= outer.bounds.bottom;
    const area = item => item.bounds ? (item.bounds.right - item.bounds.left) * (item.bounds.bottom - item.bounds.top) : Infinity;
    // the scrollable that holds the point (the smallest), or the largest one on screen when no target was given
    const scrollables = elements.filter(item => item.kind === 'compose' && item.actions?.includes('ScrollBy'));
    const composeTarget = (element?.actions?.includes('ScrollBy') ? element : null) ?? (point ? scrollables.filter(item => inside(item, point)).sort((a, b) => area(a) - area(b))[0] : scrollables.sort((a, b) => area(b) - area(a))[0]);
    if (composeTarget) { const [, owner, node] = String(composeTarget.key).split(':'); deviceView.queueComposeAction(Number(owner), Number(node), 'ScrollBy', [dx, dy]); await flushPendingInputs(); return { via: 'ScrollBy', element: composeTarget.name, dx, dy }; }
    const views = this.views().filter(view => /ScrollView|RecyclerView|ListView|NestedScrollView/.test(String(view.type)) && (!point || inside(view, point))).sort((a, b) => b.depth - a.depth);
    if (!views.length) throw Object.assign(new Error('Nothing scrollable on screen.'), { code: 'not-found' });
    const previous = state.pendingScrollBys.get(views[0].id) ?? { dx: 0, dy: 0 }; state.pendingScrollBys.set(views[0].id, { dx: previous.dx + dx, dy: previous.dy + dy }); await flushPendingInputs();
    return { via: 'View scroll', id: views[0].id, dx, dy };
  },
  async back() { if (!state.canGoBack) throw Object.assign(new Error('There is no previous screen to go back to.'), { code: 'bad-args' }); await backAPK(); return { back: true }; },
  scrollTo: args => labScrollCall('scrollTo', args), scrollInfo: args => labScrollCall('info', args),   // to a position / percentage (src/lab-scroll.js), as lab.scrollTo of the plugins
};
// The Controls panel and the device's apps for MCP (src/mcp-tools.js: app_data, device, host_redirects; and the adb device facade below: install, open, close): each does
// what the page's own control does.
const DEVICE_KEYS_MCP = ['screen', 'orientation', 'locale', 'darkTheme', 'fontScale', 'animatorScale', 'hour24', 'timeZone', 'battery', 'connectivity', 'navigation', 'renderer', 'headlessRender', 'engine', 'eventSeconds', 'memoryMiB', 'raster'];
/** The apps of the device's home screen as the MCP tools name them (ids an agent can carry: printableShelfId), and the app of this VM. */
const mcpAppList = async () => (apkShelf ? await apkShelf.list() : []).map(({ icon, id, ...item }) => ({ id: printableShelfId(id), ...item, current: id === state.shelfId, open: id === state.shelfId && state.apkRunning }));
const mcpAppState = () => ({ id: state.shelfId ? printableShelfId(state.shelfId) : null, packageName: state.inventory?.packageName ?? null, file: state.currentSource?.name ?? null, running: state.apkRunning,
  ...(state.inventory?.unsupportedFeatures?.length ? { cannotRun: [...state.inventory.unsupportedFeatures] } : {}), error: state.lastAPKError ? String(state.lastAPKError.error?.message ?? state.lastAPKError.error) : null });
const mcpNamedApp = async ({ id = null, packageName = null, name = null } = {}) => id || packageName || name ? resolveShelfApp(apkShelf ? await apkShelf.list() : [], { id, packageName, name }) : null;
const waitIdle = async (ms = 60000) => { for (const until = Date.now() + ms; (state.busy || state.runStarting || apkVM.pending) && Date.now() < until;) await new Promise(resolve => setTimeout(resolve, 50)); };
const mcpControls = {
  async appData(payload) {
    if (!state.runtime || !state.launchAttempted) throw new Error('No app is running: open and start an app first.');
    await waitIdle(); const { appData, snapshot } = await apkVM.appStorage(payload); if (snapshot) renderSnapshot(snapshot); if ($('cp-sec-data')?.open && payload.op !== 'overview') appDataPanel.refresh(); return appData;
  },
  device(set = null) {
    const pick = settings => ({ ...Object.fromEntries(DEVICE_KEYS_MCP.filter(key => settings[key] !== undefined).map(key => [key, settings[key]])), networkCondition: settings.network?.condition ?? { profile: 'normal', latencyMs: 0, bandwidthKbps: 0, packetLossPct: 0 } });
    if (set && typeof set === 'object' && (set.language || set.region)) { const [language, region] = String(set.locale ?? deviceState.settings.locale).split('-'); set = { ...set, locale: `${set.language ?? language}-${String(set.region ?? region).toUpperCase()}` }; delete set.language; delete set.region; }
    if (set && typeof set === 'object') {
      let nextNetwork = deviceState.settings.network;
      let rest = set;
      if ('networkCondition' in set) {
        const rawCond = typeof set.networkCondition === 'string' ? { profile: set.networkCondition } : set.networkCondition;
        nextNetwork = { ...deviceState.settings.network, condition: sanitizeNetworkCondition(rawCond) };
        const { networkCondition, ...other } = set;
        rest = other;
      }
      const unknown = Object.keys(rest).filter(key => !DEVICE_KEYS_MCP.includes(key));
      if (unknown.length) throw new Error(`Unknown settings: ${unknown.join(', ')} (available: ${[...DEVICE_KEYS_MCP, 'networkCondition'].join(', ')})`);
      applyDeviceSettings(sanitizeSettings({ ...deviceState.settings, ...rest, network: nextNetwork }));
    }
    return { settings: pick(deviceState.settings), screens: DEVICE_SCREENS.map(([id]) => id), languages: DEVICE_LANGUAGE_CODES, regions: 'any ISO 3166 alpha-2 country (set.region), with set.language: locale = language-REGION', connectivity: ['online', 'metered', 'offline'], appRunning: state.apkRunning };
  },
  harReplay: {
    status: () => harReplayPanel.status(),
    async set(config = {}) {
      if (config.clear) { await harReplayPanel.clear(); return harReplayPanel.status(); }
      if (config.capture) {
        const res = await harReplayPanel.captureFromNetlog(config);
        if (!res.ok) throw new Error(res.error);
        return res;
      }
      if (config.har !== undefined && config.har !== null) {
        const res = await harReplayPanel.loadHar(config.har, config);
        if (!res.ok) throw new Error(res.error);
        return res;
      }
      const s = harReplayPanel.state;
      if (typeof config.enabled === 'boolean') s.enabled = config.enabled;
      if (config.unmatched !== undefined) s.unmatched = String(config.unmatched);
      if (typeof config.looseQuery === 'boolean') s.looseQuery = config.looseQuery;
      if (config.ignoreQuery !== undefined) s.ignoreQuery = Array.isArray(config.ignoreQuery) ? config.ignoreQuery.join(', ') : String(config.ignoreQuery ?? '');
      if (typeof config.matchBody === 'boolean') s.matchBody = config.matchBody;
      if (config.timing !== undefined) s.timing = String(config.timing);
      await harReplayPanel.apply();
      return harReplayPanel.status();
    },
  },
  async apps(action = 'list', id = null) {
    if (action === 'list') return { apps: await mcpAppList(), running: state.apkRunning, file: state.currentSource?.name ?? null };
    if (action === 'open') { if (!id) throw new Error('id is required (from apps list)'); return mcpControls.openApp({ id: String(id) }); }
    await waitIdle();
    if (action === 'restart') { if (!state.currentSource) throw new Error('No APK open'); state.needsRestart = true; await runAPK(); }
    else if (action === 'stop') cancelOperation();
    else throw new Error('action is list, open, restart or stop');
    await waitIdle(); return mcpAppState();
  },
  /** adb install: the file the bridge handed over is installed as a file dropped on the page is (read in the Worker, kept on the home screen); `open` also starts it. */
  async installApk(file, { open = false } = {}) {
    if (!file || !/\.(apk|aab|apks|xapk|apkm)$/i.test(file.name)) throw new Error('The file must be an .apk, .aab or a split-APK set (.apks / .xapk / .apkm).');
    file = await bundleAsApk(file);
    if (file.size > 1024 * 1024 * 1024) throw new Error('This lab limits APKs to 1 GiB.');
    const source = { file, name: file.name };
    await importSource(source, open); await waitIdle();
    if (state.currentSource !== source) throw new Error(`The installation of ${file.name} was interrupted: another APK was opened in the page.`);
    if (!state.inventory) throw new Error(`Could not install ${file.name}: ${state.lastAPKError ? String(state.lastAPKError.error?.message ?? state.lastAPKError.error) : 'reading the APK was canceled'}`);
    appendTrace(`adb install: ${file.name} installed${open ? ' and opened' : ''}`);
    return { installed: true, ...mcpAppState(), launcherActivity: state.inventory.launcherActivity ?? null, sizeBytes: file.size, ...(open ? { opened: state.apkRunning } : { note: 'Installed on the home screen; adb shell monkey -p <package> 1 opens it.' }) };
  },
  /** adb's open (am start, monkey): what a tap on the app's launcher icon does. The app of this VM is started (or brought back from the background); another installed one is loaded and started. */
  async openApp(selector = {}) {
    const entry = await mcpNamedApp(selector);
    if (!entry && !state.currentSource) throw new Error('No current app: say which one to open (id, package or name; apps lists the installed ones) or install one with adb install.');
    await waitIdle();
    const current = entry ? entry.id === state.shelfId && !!state.currentSource : true;
    if (current && state.runtime && state.apkRunning) {
      const mode = taskSwitcher?.state?.(); if (mode === 'home' || mode === 'overview') { await taskSwitcher.resume?.(); await waitIdle(); }
      return { opened: true, alreadyOpen: true, ...mcpAppState() };
    }
    if (current && (state.runtime || state.needsRestart)) await runAPK();
    else if (entry) await openSavedApp(entry.id);
    else { state.needsRestart = true; await runAPK(); }   // the VM of the current APK was ended (apps stop): reopened in a fresh Worker
    await waitIdle(); if (state.apkRunning) appendTrace('adb (open): app opened');
    return { opened: state.apkRunning, ...mcpAppState() };
  },
  /** adb's close (am force-stop): the app is thrown away as from the recents (dismissApp). One app runs at a time: a named app that is not the open one is reported, not closed. */
  async closeApp(selector = {}) {
    const entry = await mcpNamedApp(selector);
    if (entry && entry.id !== state.shelfId) return { closed: false, ...mcpAppState(), note: `${printableShelfId(entry.id)} is not the open app.` };
    if (state.busy || state.runStarting) await waitIdle(5000);
    if (state.busy || state.runStarting) { cancelOperation(); appendTrace('adb (close): the app was still opening; the VM was ended'); return { closed: true, ...mcpAppState(), note: 'The app was still opening: the VM was ended.' }; }
    if (!state.runtime || !state.apkRunning) return { closed: false, ...mcpAppState(), note: state.currentSource ? 'The current app is not open.' : 'No app is open.' };
    dismissApp('by adb (close)');
    return { closed: !state.apkRunning, ...mcpAppState() };
  },
  async openLink({ link = '', action = '', component = '' } = {}) {
    const request = buildDeepLinkRequest({ link, action: action || undefined, component }), packageName = request.component?.includes('/') ? request.component.split('/')[0] : null;
    if (packageName) { const note = await adbDevice.ensureLoaded(packageName); if (note) appendTrace(note); }
    const outcome = await adbDevice.startIntent(request, { packageName }); await waitIdle(); const result = describeDeepLink(outcome);
    return { state: result.state, message: result.message, ...(result.detail ? { detail: result.detail } : {}), packageName: outcome.packageName ?? null, ...(outcome.notes?.length ? { notes: outcome.notes } : {}) };
  },
  hostRedirects(rules = null) {
    if (Array.isArray(rules)) applyDeviceSettings(sanitizeSettings({ ...deviceState.settings, network: { ...deviceState.settings.network, hostMap: rules } }));
    return { rules: deviceState.settings.network?.hostMap ?? [], allowedHosts: deviceState.settings.network?.allowedHosts ?? [] };
  },
  permissions(name = null, value = null) { if (!permissionsPanel) throw new Error('Permissions are not available'); return { permissions: name ? permissionsPanel.set(name, value) : permissionsPanel.list() }; },
};
/** The device as the adb interpreter drives it (src/adb-commands.js, the `adb` MCP tool): each method is the page's own path for that action, the same ones the panels, the launcher and
 * the other MCP tools use. Failures are Errors with what is missing; nothing answers for a path the page does not have. */
const adbFail = message => Object.assign(new Error(message), { code: 'adb' });
const adbFocusedFieldNow = () => {   // the text field keys go to: the focused editable Compose node (of the owner the VM's InputMethodManager serves, when there is one), else the focused View text field
  const editable = item => item.focused === true && (item.editableText != null || (item.actions ?? []).some(action => (action.name ?? action) === 'SetText'));
  const owners = (state.lastSnapshot?.composeSemantics?.owners ?? []).filter(item => item.attached !== false), served = state.imeState?.connected ? state.imeState.servedViewId : null;
  const owner = owners.find(item => item.ownerViewId === served && (item.nodes ?? []).some(editable)) ?? owners.find(item => (item.nodes ?? []).some(editable)), node = owner?.nodes?.find(editable) ?? null;
  if (node) return { compose: true, ownerViewId: owner.ownerViewId, nodeId: node.nodeId, text: node.editableText ?? '', served: owner.ownerViewId === served };
  let found = null; (function walk(view) { if (!view || found) return; if (view.focused && typeof view.text === 'string' && view.inputType !== undefined && !view.readOnly && (view.kind === 'input' || state.viewElements.get(String(view.id))?.dataset?.kind === 'input')) found = view; for (const child of view.children ?? []) walk(child); })({ children: state.lastSnapshot?.views ?? [] });
  return found ? { compose: false, id: found.id, text: found.text ?? '' } : null;
};
/** The focused field, waiting a little for it: the focus of a tap reaches the page with the frame that follows it, and a Compose field's input session (its InputConnection) a
 *  frame later still. A field that has none after the wait is returned as it is: its keys then take the SetText fallback, which the result says. */
const adbFocusedField = async () => { for (const until = Date.now() + 2000; ;) { await flushPendingInputs(); if (state.lastSnapshot?.composeSemanticsStale) await freshenSemantics(); const field = adbFocusedFieldNow(); if ((field && (!field.compose || field.served)) || Date.now() >= until) return field; await new Promise(resolve => setTimeout(resolve, 100)); } };
// What a key of `input keyevent` is to a focused text field: the character an unmodified key of a standard keyboard types (android.view.KeyEvent key codes: digits 7-16, letters 29-54,
// punctuation), committed as a keyboard commits it, or a cursor key (D-pad, Page Up/Down, Home/End), sent as a KeyEvent through the field's InputConnection as the page's own
// keyboard sends it. Other keys would have to be dispatched to the window, which the page cannot do.
const ADB_CURSOR_KEYS = new Set([19, 20, 21, 22, 92, 93, 122, 123]);
const ADB_KEY_CHARACTERS = new Map([...'0123456789'].map((ch, i) => [7 + i, ch]).concat([...'abcdefghijklmnopqrstuvwxyz'].map((ch, i) => [29 + i, ch]), [[17, '*'], [18, '#'], [55, ','], [56, '.'], [62, ' '], [68, '`'], [69, '-'], [70, '='], [71, '['], [72, ']'], [73, '\\'], [74, ';'], [75, "'"], [76, '/'], [77, '@'], [81, '+']]));
const adbDevice = {
  async info() {
    const d = resolveDevice(deviceState.settings), inventory = state.inventory, screen = state.apkRunning ? await pluginHost.query('screen', {}).catch(() => null) : null, mode = taskSwitcher?.state?.();
    return { packageName: inventory?.packageName ?? null, loaded: !!state.currentSource && !!inventory, running: !!state.runtime && state.apkRunning, starting: state.busy || state.runStarting, background: mode === 'home' || mode === 'overview',
      activity: screen?.activity ?? null, tasks: screen?.tasks ?? [], dialogs: screen?.dialogs ?? 0, widthPx: d.widthDp, heightPx: d.heightDp, densityDpi: 160, pid: logcatPanel.store.entries.at(-1)?.pid ?? null,
      inventory: inventory ? { packageName: inventory.packageName, versionName: inventory.manifestAttrs?.versionName ?? null, versionCode: inventory.manifestAttrs?.versionCode ?? null, minSdk: inventory.usesSdk?.minSdkVersion ?? null, targetSdk: inventory.usesSdk?.targetSdkVersion ?? null, requestedPermissions: (inventory.usesPermissions ?? []).map(item => item.name) } : null };
  },
  async packages() {
    const out = (apkShelf ? await apkShelf.list() : []).filter(item => item.packageName).map(item => ({ packageName: item.packageName, system: false }));
    if (state.inventory?.packageName && !out.some(item => item.packageName === state.inventory.packageName)) out.push({ packageName: state.inventory.packageName, system: false });   // a hosted example is not on the home screen
    for (const companion of state.inventory?.companionPackages ?? []) out.push({ packageName: companion.packageName, system: true });   // the packages of a device option (microG)
    return out;
  },
  async install(file, { grant = false } = {}) {
    await mcpControls.installApk(file, { open: false });
    if (grant) for (const permission of permissionsPanel?.list() ?? []) if (permission.applicable && permission.state !== 'allow') permissionsPanel.set(permission.name, 'allow');
  },
  /** Loads the package's APK into the VM (not started) when it is not the one there: one app at a time. -> a note, or null when it was already loaded. */
  async ensureLoaded(packageName) {
    await waitIdle();
    if (state.inventory?.packageName === packageName && state.currentSource) { if (!state.runtime) { await importSource(state.currentSource); await waitIdle(); if (!state.inventory) throw adbFail(`Could not load ${packageName}: ${state.lastAPKError ? String(state.lastAPKError.error?.message ?? state.lastAPKError.error) : 'reading the APK was canceled'}`); } return null; }
    const entry = (apkShelf ? await apkShelf.list() : []).filter(item => item.packageName === packageName).sort((a, b) => b.openedAt - a.openedAt)[0]; if (!entry) throw adbFail(`The package ${packageName} is not installed.`);
    const replaced = state.apkRunning ? state.inventory?.packageName : null, got = await apkShelf.file(entry.id); if (!got) throw adbFail(`The APK of ${packageName} is no longer stored in this browser.`);
    await importSource({ file: got.file, name: got.file.name, shelfId: entry.id }, false); await waitIdle();
    if (state.inventory?.packageName !== packageName) throw adbFail(`Could not load ${packageName}: ${state.lastAPKError ? String(state.lastAPKError.error?.message ?? state.lastAPKError.error) : 'reading the APK was canceled'}`);
    return `${packageName} was loaded on the device${replaced ? `; ${replaced}, which was open, was ended (one app at a time)` : ''}.`;
  },
  async uninstall(packageName, { keepData = false } = {}) {
    const entries = (apkShelf ? await apkShelf.list() : []).filter(item => item.packageName === packageName), isCurrent = state.inventory?.packageName === packageName;
    if (!entries.length && !isCurrent) return false;
    if (!keepData) { await this.ensureLoaded(packageName); await waitIdle(); showAppData(await apkVM.clearAppData()); }   // the data goes with the package, as on a device
    await waitIdle();
    if (state.inventory?.packageName === packageName) { cancelOperation(); markLastRunEnded(); state.currentSource = null; state.inventory = null; state.shelfId = null; state.needsRestart = false; $('preview-name').textContent = 'App preview'; appInfo.render(); setStatus(`${packageName} uninstalled`); }
    for (const entry of entries) await apkShelf.remove(entry.id);
    await refreshShelf(); appendTrace(`adb: ${packageName} uninstalled${keepData ? ' (data kept)' : ' (data deleted)'}`); return true;
  },
  async clearData() {   // Settings > Apps > Clear storage: the data is wiped and the app's process ends (the APK stays loaded, not started)
    await waitIdle(); if (!state.runtime) { await importSource(state.currentSource); await waitIdle(); } if (!state.runtime) throw adbFail('No app is loaded.');
    showAppData(await apkVM.clearAppData()); appendTrace('adb: app data deleted (pm clear)'); if (state.currentSource) await importSource(state.currentSource); await waitIdle();
  },
  async openApp() { const result = await mcpControls.openApp({}); return { opened: !!result.opened, error: result.error ?? (result.cannotRun ? result.cannotRun.join('; ') : null) }; },
  async closeApp() { return mcpControls.closeApp({}); },
  /** Which installed app answers an implicit Intent: the app in the VM first, then the others by their kept filters (most recently opened first), as resolveActivity would
   *  over the installed packages. -> { packageName | null (none answers), others: [packages that also answer], unknown: [packages installed before their filters were kept] } */
  async intentHandler(intent) {
    const fields = { action: intent.action ?? null, data: intent.data ?? null, type: intent.type ?? null, categories: intent.category ?? [] }, answers = manifest => resolveIntentFields(manifest, fields).matches.length > 0;
    const current = state.inventory?.packageName && state.currentSource ? state.inventory.packageName : null, handlers = [], unknown = [];
    if (current && answers(state.inventory)) handlers.push(current);
    const entries = (apkShelf ? await apkShelf.manifests() : []).sort((a, b) => b.openedAt - a.openedAt), known = new Set(entries.filter(entry => entry.activities).map(entry => entry.packageName));
    for (const entry of entries) {
      if (!entry.packageName || entry.packageName === current || handlers.includes(entry.packageName)) continue;
      if (!entry.activities) { if (!known.has(entry.packageName) && !unknown.includes(entry.packageName)) unknown.push(entry.packageName); continue; }   // another file of the same package may carry the filters
      if (answers({ packageName: entry.packageName, activities: entry.activities })) handlers.push(entry.packageName);
    }
    return { packageName: handlers[0] ?? null, others: handlers.slice(1), unknown };
  },
  /** Starts an Activity from an Intent, as `am start`: an explicit component or package names its app; an implicit Intent goes to the installed app whose filters answer it. That
   *  app is loaded when it is not the one in the VM (one app at a time) and the Intent starts it; an app already running receives it as a new start from the system. */
  async startIntent(intent, { packageName = null } = {}) {
    await waitIdle(); const notes = [];
    if (!packageName && !intent.component) {
      const handler = await this.intentHandler(intent);
      if (handler.packageName && handler.packageName !== state.inventory?.packageName) { const note = await this.ensureLoaded(handler.packageName); if (note) notes.push(note); }
      if (handler.others.length) notes.push(`Other installed apps also answer this Intent: ${handler.others.join(', ')} (on a device the system would show the choice).`);
      if (!handler.packageName && handler.unknown.length) notes.push(`Apps installed before the lab kept the manifest filters were not searched: ${handler.unknown.join(', ')}. Open each one once to register them.`);
    }
    if (!state.runtime && state.currentSource) { await importSource(state.currentSource); await waitIdle(); }
    if (!state.runtime) throw adbFail(`No installed app answers this Intent.${notes.length ? ' ' + notes.join(' ') : ' Install the app (adb install) or name the component (-n package/.Activity).'}`);
    await flushPendingInputs(); switchMode('apk'); hideError();
    const session = activeSession, s = session.state;
    s.lastAPKError = null; s.stickyError = false;
    const token = beginOperationFor(session, 'Opening Intent…'); s.runStartedAt = Date.now();
    try { const { deepLink, snapshot } = await s.runtime.startIntent(intent, { onProgress: progress => onWorkerProgressFor(session, progress) }); if (token === s.operation) { if (deepLink?.ok && deepLink.launched) s.launchAttempted = true; if (snapshot) renderSessionSnapshot(session, snapshot); } return { ...deepLink, packageName: s.inventory?.packageName ?? null, notes }; }
    catch (error) { if (token === s.operation && error?.name !== 'TypeError') reportAPKErrorFor(session, error, 'Could not open the Intent', { crash: true }); throw error; }
    finally { finishOperationFor(session, token); }
  },
  async waitReady(ms = 15000) { const result = await waitScreenReady({ screen: () => pluginHost.query('screen', {}).catch(() => null), requests: () => netlogPanel.store.entries }, ms); return { ready: result.ready, activity: result.screen?.activity ?? null }; },
  async permissions() { return permissionsPanel?.list() ?? []; },
  async setPermission(name, value) { if (!permissionsPanel) throw adbFail('Permissions are not available'); permissionsPanel.set(name, value); },
  async tap(x, y) { const result = await mcpInput.tap({ x, y }); return result.via; },
  async swipe(x1, y1, x2, y2, ms) {
    if (!state.runtime || !state.apkRunning) throw adbFail('No app is open.');
    await flushPendingInputs(); const from = { x: x1, y: y1 }, owner = mcpInput.ownerAt(from), still = Math.hypot(x2 - x1, y2 - y1) < 1;
    if (owner && still) {   // `input swipe x y x y 1000` is how adb long-presses: the OnLongClick action of the component at the point
      const inside = item => item.bounds && x1 >= item.bounds.left && x1 < item.bounds.right && y1 >= item.bounds.top && y1 < item.bounds.bottom, area = item => (item.bounds.right - item.bounds.left) * (item.bounds.bottom - item.bounds.top);
      const target = (await pluginHost.query('layoutBounds', { names: false })).filter(item => item.kind === 'compose' && item.actions?.includes('OnLongClick') && inside(item)).sort((a, b) => area(a) - area(b))[0];
      if (!target) throw adbFail('Long press: no component at that point has the OnLongClick action.');
      const [, ownerId, node] = String(target.key).split(':'); deviceView.queueComposeAction(Number(ownerId), Number(node), 'OnLongClick'); await flushPendingInputs(); return `long press on ${target.name} (the component's OnLongClick action)`;
    }
    if (owner) {   // a real drag through the window: DOWN, MOVEs and UP with the gesture's own clock, one sample per request so none is merged
      const steps = Math.max(2, Math.min(40, Math.round(ms / 16))), t0 = performance.now(), at = k => ({ x: x1 + (x2 - x1) * k - owner.bounds.left, y: y1 + (y2 - y1) * k - owner.bounds.top, t: t0 + ms * k });
      for (let i = 0; i <= steps + 1; i++) { const k = Math.min(1, i / steps), sample = at(k); state.pendingPointers.push({ ownerViewId: owner.id, action: i === 0 ? 0 : i === steps + 1 ? 1 : 2, x: sample.x, y: sample.y, t: i === steps + 1 ? sample.t + 1 : sample.t }); await flushPendingInputs(); }
      return `real drag (MotionEvents) from ${Math.round(x1)},${Math.round(y1)} to ${Math.round(x2)},${Math.round(y2)} in ${ms} ms`;
    }
    const view = mcpInput.views().filter(item => /ScrollView|RecyclerView|ListView|NestedScrollView|ViewPager/.test(String(item.type)) && x1 >= item.bounds.left && x1 < item.bounds.right && y1 >= item.bounds.top && y1 < item.bounds.bottom).sort((a, b) => b.depth - a.depth)[0];
    if (!view) throw adbFail('Nothing at that point takes the gesture: outside a Compose screen the page scrolls scrollable Views (View.scrollBy), and there is none there.');
    const previous = state.pendingScrollBys.get(view.id) ?? { dx: 0, dy: 0 }; state.pendingScrollBys.set(view.id, { dx: previous.dx + (x1 - x2), dy: previous.dy + (y1 - y2) }); await flushPendingInputs();
    return `scroll of View ${view.id} by View.scrollBy (outside Compose the page does not send MotionEvents)`;
  },
  async text(text) {
    const field = await adbFocusedField(); if (!field) throw adbFail('No text field has focus: tap the field first (input tap).');
    if (!field.compose) { state.pendingInputs.set(field.id, field.text + text); await flushPendingInputs(); return 'appended to the end of the field (View)'; }
    const characters = [...text], fallbacks = state.imeFallbacks ?? 0;
    deviceView.queueComposeAction(field.ownerViewId, field.nodeId, 'ime', characters.map((character, index) => ({ kind: 'commit', text: character, fallbackText: field.text + characters.slice(0, index + 1).join('') }))); await flushPendingInputs();
    return (state.imeFallbacks ?? 0) > fallbacks ? 'SetText (the field has no InputConnection)' : 'keyboard (InputConnection), character by character';
  },
  async key(code) {
    const enter = code === 66 || code === 160, character = ADB_KEY_CHARACTERS.get(code);
    const cursor = ADB_CURSOR_KEYS.has(code);
    if (!enter && code !== 67 && code !== 112 && character === undefined && !cursor) throw adbFail(`Key ${code}: the page has no KeyEvent dispatch to the window. BACK (4), HOME (3), APP_SWITCH (187) have a path and, in a focused text field, letters, digits, punctuation, space, ENTER, DEL, FORWARD_DEL and the cursor keys.`);
    const field = await adbFocusedField();
    if (!field) throw adbFail(`Key ${code}: no text field has focus (tap the field first). The page has no KeyEvent dispatch to the window; outside a field only BACK (4), HOME (3) and APP_SWITCH (187) have a path.`);
    if (!field.compose) {
      if (code === 67) { state.pendingInputs.set(field.id, [...field.text].slice(0, -1).join('')); await flushPendingInputs(); return 'last character deleted (View)'; }
      if (character !== undefined) { state.pendingInputs.set(field.id, field.text + character); await flushPendingInputs(); return `"${character}" appended to the end of the field (View)`; }
      throw adbFail(`Key ${code}: in a View field the page types characters and deletes the last one (DEL, 67); the cursor keys only have a path in a Compose field.`);
    }
    const op = enter ? { kind: 'enter' } : code === 67 ? { kind: 'deleteBackward', fallbackText: [...field.text].slice(0, -1).join('') } : code === 112 ? { kind: 'deleteForward' } : cursor ? { kind: 'key', code, meta: 0, fallbackText: null } : { kind: 'commit', text: character, fallbackText: field.text + character };
    deviceView.queueComposeAction(field.ownerViewId, field.nodeId, 'ime', [op]); await flushPendingInputs();
    return op.kind === 'key' ? 'cursor key through the focused field\'s InputConnection (sendKeyEvent)' : op.kind === 'enter' ? 'keyboard action (Enter) on the focused field' : op.kind === 'commit' ? `"${character}" by the keyboard (commitText) in the focused field` : 'delete in the focused field';
  },
  async keyCode(name) { const table = (await import('./framework-constants-data.js?v=c3cc2e934d2f')).default.classes['android/view/KeyEvent'] ?? []; for (const group of table) for (const [constant, type, value] of group) if (constant === name && type === 'I') return value; return null; },
  async nav(button) {
    await waitIdle(); const done = await taskSwitcher?.navigate?.(button);
    if (!done) throw adbFail(button === 'back' ? 'BACK: there is no app in front.' : button === 'home' ? 'HOME: the device is already on the home screen.' : 'APP_SWITCH: there is no open app.');
    await waitIdle(); return { back: 'went back one screen (onBackPressed)', home: 'app in the background, home screen', overview: 'recents', foreground: 'back to the app' }[done];
  },
  async screenshot() { return pluginHost.query('screenshot', {}); },
  async snapshot() { await flushPendingInputs(); if (state.lastSnapshot?.composeSemanticsStale) await freshenSemantics(); return state.lastSnapshot; },
  async resourceNames(ids) { const names = new Map(); for (let i = 0; i < ids.length; i += 256) { const reply = await pluginHost.query('resourceIds', { ids: ids.slice(i, i + 256) }).catch(() => null); for (const [id, name] of Object.entries(reply?.names ?? {})) if (name) names.set(Number(id), name); } return names; },
  async logcat() {
    if (apkVM.worker && !state.logcatStreamingSent) {   // the Worker posts its ring's recent lines before it answers: they are in the store when this resolves
      adbLogcatHold = Date.now() + 30000; clearTimeout(adbLogcatHoldTimer); adbLogcatHoldTimer = setTimeout(() => { syncLogcatStreaming().catch(() => {}); }, 30050);
      await syncLogcatStreaming().catch(() => {});
    }
    return logcatPanel.store.entries;
  },
  /** `adb logcat` that follows: listener() after each batch of lines; while one listens the Worker streams its lines to the page. -> stop() */
  watchLogcat(listener) { adbLogcatWatchers.add(listener); if (adbLogcatWatchers.size === 1) syncLogcatStreaming().catch(() => {}); return () => { if (adbLogcatWatchers.delete(listener) && !adbLogcatWatchers.size) syncLogcatStreaming().catch(() => {}); }; },
  async clearLogcat() { logcatPanel.reset(); },
  async settings() { return deviceState.settings; },
  async setSettings(patch) { applyDeviceSettings(sanitizeSettings({ ...deviceState.settings, ...patch })); await waitIdle(); },
  async buildProps() { return Object.fromEntries(identityProperties(identitySource())); },   // the device identity (src/device-identity.js): the lab's, or the custom one the user typed, of the running app (else of the panel); its ABI part is that of the running app's ABI option
  async sharedFiles() { await filesPanel.ready?.catch?.(() => {}); return filesPanel.state.files.map(file => ({ id: file.id, name: file.name, mime: file.mime, size: file.size, modified: file.modified })); },
  async pushShared(file) { const before = new Set(filesPanel.state.files.map(item => item.id)); await filesPanel.addFiles([file]); const added = filesPanel.state.files.find(item => !before.has(item.id)); if (!added) throw adbFail(filesPanel.state.note || 'The file was not accepted by the device storage.'); return { name: added.name }; },
  async removeShared(id) { await filesPanel.removeFile(id); },
  async sharedBlob(id) { const file = filesPanel.state.files.find(item => item.id === id); if (!file) throw adbFail('The file is no longer on the device.'); return file.blob; },
};
// record_screen (MCP): the video is painted from the rasters on screen (src/screen-recorder.js); starting and stopping show in the execution log and the status line
let recordingRestoresHeadless = false;
const restoreHeadlessAfterRecording = () => {
  if (!recordingRestoresHeadless) return;
  recordingRestoresHeadless = false;
  if (headlessForLoad() && apkVM.worker) apkVM.setHeadless(true).catch(() => {});
};
const screenRecorder = createScreenRecorder({
  paint: (canvas, options) => paintScreen(state.lastSnapshot, id => state.viewElements.get(String(id)) ?? null, canvas, options),
  onEnd: restoreHeadlessAfterRecording,
});
const recordingFacade = {
  start(options) {
    if (!state.runtime || !state.apkRunning) throw new Error('No app is open: open an app before recording the screen.');
    if (screenRecorder.status()?.recording) throw Object.assign(new Error('A recording is already in progress: stop it (stop) before starting another.'), { code: 'busy' });
    if (!headlessForLoad() || !apkVM.worker) return screenRecorder.start(options);
    recordingRestoresHeadless = true;
    return (async () => {
      try {
        await apkVM.setHeadless(false);
        await ensureRenderedFrame();
        return screenRecorder.start(options);
      } catch (error) {
        restoreHeadlessAfterRecording();
        throw error;
      }
    })();
  },
  stop: () => screenRecorder.stop(),
  status: () => screenRecorder.status(),
  discard: () => screenRecorder.discard(),
};
mcpControls.recordScreen = {
  async start(options) { const started = await recordingFacade.start(options); appendTrace(`MCP (record_screen): recording the screen, ${started.width}×${started.height} at ${started.fps} frames/s, up to ${started.maxSeconds} s (${started.container})`); return started; },
  async stop() { const video = await recordingFacade.stop(); appendTrace(`MCP (record_screen): recording ended, ${video.seconds} s, ${video.frames} frames, ${formatSize(video.bytes)}`); return video; },
  status: () => recordingFacade.status(), discard: () => recordingFacade.discard(),
};
// Photo and Record in the device bar (src/device-media.js): the same capture and recorder as MCP's screenshot and record_screen, saved as downloads
createDeviceMedia({ photoButton: $('device-photo'), recordButton: $('device-record'), recorder: recordingFacade, isRunning: () => !!(state.runtime && state.apkRunning && state.lastSnapshot),
  capture: async () => { const snapshot = await ensureRenderedFrame(); return captureImage({ snapshot: snapshot ?? state.lastSnapshot, getHost: id => state.viewElements.get(String(id)) ?? null, maxWidth: 2048 }); },
  getPackage: () => state.inventory?.packageName ?? state.fileName ?? 'app', status: (message, kind) => setStatus(message, kind), trace: line => appendTrace(line),
  save: (name, blob) => { const url = URL.createObjectURL(blob), link = document.createElement('a'); link.href = url; link.download = name; document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); } });
const adbInterpreter = createAdb(adbDevice);
mcpControls.adb = (input, io) => runAdb('MCP', input, io);
// The adb terminal of the tool dock and lab.adb of the plugins run the same interpreter; every command is written to the execution log with who ran it
const runAdb = (who, input, io) => { appendTrace(`adb (${who}): ${typeof input.command === 'string' ? input.command : (input.args ?? []).join(' ')}`.slice(0, 400)); return adbInterpreter.run(input, io); };
if ($('adb-terminal')?.querySelector?.('.adb-output')) window.apkLabTerminal = createAdbTerminal({ root: $('adb-terminal'), run: (command, io) => runAdb('terminal', { command }, io) });
window.apkLabAdb = adbInterpreter;   // test and console access: await apkLabAdb.run({ command: 'adb shell wm size' })
// The lab as an adb device of this computer (src/relay-adb.js): while the APK Lab Relay runs with --platform android, adb and Android Studio see the device APK-LAB and every
// command they send runs in the interpreter above. Connected by itself; nothing is opened while no such relay answers, and the page looks again with a growing pause.
function showRelayAdbState({ state, serial, name, message } = relayAdb.state) {
  const note = $('dev-relay-adb-note'); if (!note) return;
  const abis = String(identityProperties(identitySource()).get('ro.product.cpu.abilist') ?? '');
  const abiNote = /^(wasm32,?)*$/.test(abis) ? ` The device's only ABI is wasm32, which Android Studio does not know (it says the device supports no ABI and leaves out ABI splits): turn on Device › Run ARM64 native code and open the app again to run arm64-v8a native code.` : '';
  const text = state === 'connected' ? `adb: ${name} (${serial}) connected: adb and Android Studio on this computer see this page as a device.${abiNote}` : state === 'replaced' ? 'adb: another tab took over the device APK-LAB. Reload this page to take it back.' : state === 'error' ? `adb: the relay could not list the device (${message})` : '';
  note.hidden = !text; note.textContent = text; note.dataset.state = state === 'connected' ? 'ok' : state === 'off' ? '' : 'warn';
}
const relayAdb = createRelayAdb({ adb: adbInterpreter, props: () => adbDevice.buildProps(), trace: line => appendTrace(line), onState: state => showRelayAdbState(state),
  base: () => relayAdbBase($('dev-proxy')?.value ?? deviceState.settings?.network?.proxyUrl ?? ''),
  allowed: async () => { const access = await localNetworkAccess(); return access === 'granted' || access === 'unsupported'; },   // a page that would make the browser ask looks only after the user's "Look for the relay"
  controls: { settings: () => adbDevice.settings(), setSettings: patch => adbDevice.setSettings(patch),
    setLocation: async (latitude, longitude) => { const block = { ...deviceState.settings.location, enabled: true, latitude, longitude }; deviceState.settings = { ...deviceState.settings, location: block }; fleetStore.saveSettings(activeSession.profileId, deviceState.settings); permissionsPanel.refreshLocation(); if (apkVM.worker) await apkVM.setPermissions({ location: block }).catch(() => {}); } },
  framebuffer: async () => {   // Android Studio's screenshot: the screen's PNG as RGBA pixels
    if (!state.runtime || !state.apkRunning || typeof createImageBitmap !== 'function' || typeof OffscreenCanvas !== 'function') return null;
    const shot = await adbDevice.screenshot(), bitmap = await createImageBitmap(shot.blob), canvas = new OffscreenCanvas(bitmap.width, bitmap.height), context = canvas.getContext('2d');
    context.drawImage(bitmap, 0, 0); bitmap.close?.();
    return { width: canvas.width, height: canvas.height, rgba: new Uint8Array(context.getImageData(0, 0, canvas.width, canvas.height).data.buffer) };
  } });
relayAdb.watch();
document.addEventListener?.('visibilitychange', () => { if (document.visibilityState === 'visible') relayAdb.nudge(); });
const mcpTools = createMcpTools({ debug: { controller: () => codeTool.debugger, actions: debugActions, owner: mcpCaller }, hook: spec => methodHooksPanel.add(mcpCaller, spec), controls: mcpControls, input: mcpInput, actions: { mock: spec => pluginActions.mock(mcpCaller, spec), unmock: id => pluginActions.unmock(mcpCaller, { id }), mocks: () => pluginActions.mocks(mcpCaller), reload: mode => pluginActions.reload(mcpCaller, { mode }) }, query: (method, args) => pluginHost.query(method, args), plugins: () => pluginHost.list?.() ?? [], pluginStore: { list: () => pluginsPanel?.list?.() ?? [], save: spec => { const saved = pluginsPanel.save(spec); appendTrace(`MCP (save_plugin): plugin "${saved.plugin.name}" ${saved.created ? 'created' : 'changed'}${saved.plugin.enabled ? '' : ' (off)'}`); return saved; } }, clickButton: (id, button) => pluginHost.clickButton(id, button, { by: 'mcp' }), logcat: () => logcatPanel.store.entries, network: () => netlogPanel.store.entries, frameStats: () => frameMeter.enabled ? frameMeter.summary() : null, waitNext: pluginHost.waitScreenChange ? ms => pluginHost.waitScreenChange(ms) : null,
  status: () => ({ running: !!apkVM.worker, packageName: state.inventory?.packageName ?? null, file: state.fileName ?? null, appModified: methodHooksPanel?.summary() ?? { count: 0 } }) });
window.apkLabMcpTools = mcpTools;   // test and console access: await apkLabMcpTools.execute('plugins', {})
mcpLink = createMcpLink({ execute: (tool, args, context) => mcpTools.execute(tool, args, context), onState: ({ state: linkState, message, calls, lastTool }) => {
  const connected = linkState === 'conectado';
  $('mcp-summary').textContent = { conectado: 'connected', conectando: 'connecting', procurando: 'waiting for bridge', ocupado: 'in another tab', erro: 'error' }[linkState] ?? 'off';
  $('mcp-status').textContent = connected ? `Connected to ${message}. ${calls ? `${calls} ${calls === 1 ? 'call' : 'calls'} (last: ${lastTool}).` : 'Ask the MCP client for something.'}` : message || 'Disconnected.';
  $('mcp-status').dataset.state = connected ? 'ok' : linkState === 'erro' ? 'error' : '';
  $('mcp-connect').textContent = connected || linkState === 'conectando' ? 'Disconnect' : 'Connect';
  syncLogcatStreaming().catch(() => {});   // Logcat lines reach the page while the MCP client may ask for them
} });
// No pairing token (2026-11-20): the page looks for the bridge at its address and connects by itself; the stored settings of an older page lose their token once
let mcpAgent = 'claude';   // which agent's setup step 2 shows (Claude, Codex or Cursor)
const saveMcp = () => { try { globalThis.localStorage?.setItem(MCP_KEY, JSON.stringify({ url: $('mcp-url').value, lan: $('mcp-lan').checked, agent: mcpAgent })); } catch { /* the fields last for this page */ } };
// The two things the user copies: the terminal command that starts the bridge, and the address (inside the Claude Code command) the agent connects to.
const mcpTexts = () => {
  const port = mcpBridgePort($('mcp-url').value), lan = $('mcp-lan').checked;
  let scriptUrl = 'tools/lab-mcp.mjs'; try { scriptUrl = new URL('tools/lab-mcp.mjs', location.href).href; } catch { /* keeps the relative form */ }
  const setup = mcpAgentSetup(mcpAgent, { port, host: lan ? '<local IP the bridge shows>' : '127.0.0.1' });
  return { serve: mcpServeCommand({ port, origin: location.origin, lan, scriptUrl }), agent: setup.text, where: setup.where, link: lan ? null : setup.link };   // the one-click link needs a real address, so not in the network mode
};
const renderMcpConfig = () => {
  const texts = mcpTexts(); $('mcp-config-json').textContent = texts.serve; $('mcp-agent-command').textContent = texts.agent; $('mcp-agent-where').textContent = texts.where;
  for (const button of [...($('mcp-agent-pick').querySelectorAll?.('button') ?? [])]) button.setAttribute('aria-pressed', String(button.dataset.agent === mcpAgent));
  const link = $('mcp-agent-link'); link.hidden = !texts.link; if (texts.link) link.href = texts.link; else link.removeAttribute?.('href');
};
$('mcp-agent-pick').addEventListener('click', event => { const agent = event.target.closest?.('button')?.dataset.agent; if (!MCP_AGENTS.includes(agent)) return; mcpAgent = agent; saveMcp(); renderMcpConfig(); });
try { const saved = migrateMcpSettings(JSON.parse(globalThis.localStorage?.getItem(MCP_KEY) ?? 'null')); $('mcp-url').value = saved.url; $('mcp-lan').checked = saved.lan; if (MCP_AGENTS.includes(saved.agent)) mcpAgent = saved.agent; if (saved.changed) saveMcp(); } catch { /* storage unavailable */ }
renderMcpConfig();
$('mcp-url').addEventListener('input', () => { saveMcp(); renderMcpConfig(); });
$('mcp-url').addEventListener('change', () => { if (mcpLink.state.watching) mcpLink.watch({ url: $('mcp-url').value }); });   // another port: look there
$('mcp-lan').addEventListener('change', () => { saveMcp(); renderMcpConfig(); });
for (const [buttonId, codeId, pick] of [['mcp-copy', 'mcp-config-json', 'serve'], ['mcp-copy-agent', 'mcp-agent-command', 'agent']]) $(buttonId).addEventListener('click', async () => {
  const text = mcpTexts()[pick], button = $(buttonId);
  let copied = false; try { await navigator.clipboard.writeText(text); copied = true; } catch { /* no clipboard permission: select the text instead */ }
  if (!copied) { const range = document.createRange(); $(codeId).textContent = text; range.selectNodeContents($(codeId)); const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range); }
  button.textContent = copied ? 'Copied' : 'Selected: Ctrl+C'; setTimeout(() => { button.textContent = 'Copy'; }, 1800);
});
$('mcp-connect').addEventListener('click', () => {
  if (mcpLink.connected || mcpLink.state.state === 'conectando') { mcpLink.disconnect(); return; }
  saveMcp(); mcpWatchStarted = true; mcpLink.connect({ url: $('mcp-url').value });
});
// Looking for the bridge by itself: at once where the browser does not ask before a page reaches this computer; where it would ask (a public page, Local Network Access), only once
// the user opens this section, so a visitor who never uses MCP is never asked. A hidden tab looks again when it is shown.
let mcpWatchStarted = false;
const beginMcpWatch = () => { if (mcpWatchStarted) { mcpLink.nudge(); return; } mcpWatchStarted = true; mcpLink.watch({ url: $('mcp-url').value }); };
localNetworkAccess().then(access => {
  if (access === 'granted' || access === 'unsupported') { beginMcpWatch(); return; }
  if (mcpWatchStarted) return;
  $('mcp-status').textContent = access === 'denied' ? 'This browser blocks the page from reaching this computer (site settings › Local network access): the bridge cannot be reached.' : 'Opening "Connect an agent" looks for the bridge (the browser asks once to let this page reach your computer).';
  $('mcp-status').dataset.state = access === 'denied' ? 'error' : '';
}, () => beginMcpWatch());
$('cp-mcp-setup')?.addEventListener('toggle', () => { if ($('cp-mcp-setup').open) beginMcpWatch(); });   // Controls › Extensions › MCP › Connect an agent
document.addEventListener?.('visibilitychange', () => { if (document.visibilityState === 'visible' && mcpWatchStarted) mcpLink.nudge(); });
// "Plugins" (src/plugins-panel.js): global list, output cards under the device
// Bottom tool dock (src/tool-dock.js): Execution log, Logcat, Network, Compose and Plugins as Android Studio-like tool windows, hidden until an icon is clicked
const toolDock = createToolDock({ root: $('tool-dock'), tools: [
  { id: 'trace', label: 'Execution log', icon: '☰', details: $('trace'), count: $('trace-count') },
  { id: 'logcat', label: 'Logcat', icon: '▤', details: $('logcat'), count: $('logcat')?.querySelector?.('.logcat-count') },
  { id: 'netlog', label: 'Network', icon: '⇅', details: $('netlog'), count: $('netlog')?.querySelector?.('.netlog-count') },
  { id: 'terminal', label: 'Terminal', icon: '❯', details: $('adb-terminal'), count: $('adb-terminal')?.querySelector?.('.adb-count') },   // the adb terminal (src/adb-terminal.js): adb command lines typed by the person
  { id: 'examples', label: 'Examples', icon: '▤', details: $('scenario-catalog'), count: $('catalog-count') },   // the bundled test APKs: a dock tab, so the page itself does not scroll
  { id: 'compose', label: 'Layout', icon: '◫', details: $('compose-inspector'), count: $('compose-inspector')?.querySelector?.('.ci-count') },
  { id: 'code', label: 'Code', icon: '{}', details: $('code-browser'), count: $('code-browser')?.querySelector?.('.cb-count') },   // the Code browser (src/code-browser.js): search, smali, files, edits
  { id: 'plugins', label: 'Extensions', icon: '⧉', details: $('plugins-output'), count: $('plugins-output')?.querySelector?.('.po-count') },
] });
window.apkLabToolDock = toolDock;   // test and console access
const mocksPanel = createEndpointMocksPanel({ $, vm: apkVM });   // "Endpoint mocks" (src/endpoint-mocks.js): per package, applied live
const blockedPanel = createBlockedCallsPanel({ $, vm: apkVM, trace: line => appendTrace(line) });   // "Blocked calls" (src/blocked-calls.js): per package, applied live; the Network panel's menu and MCP use it too
const hostMapPanel = createHostMapPanel({ $, get: () => deviceState.settings.network.hostMap ?? [], set: rules => applyDeviceSettings(sanitizeSettings({ ...deviceState.settings, network: { ...deviceState.settings.network, hostMap: rules } })) });   // "Redirect hosts" (src/host-map.js): device settings, applied live
const adsPanel = createAdsPanel({
  $,
  getConfig: () => deviceState.settings.ads,
  onChange: ads => applyDeviceSettings(sanitizeSettings({ ...deviceState.settings, ads })),
  onTrigger: action => apkVM.triggerAdsAction(action),
  trace: line => appendTrace(line),
});
// ---- the Controls panel's ONE Export / Import (src/config-bundle.js): the device settings and what the Controls keep for the open app, in one versioned JSON document ----------------
/** The confirmation before an import brings plugins (JavaScript the page runs): lists them (name, size, whether one is replaced, on or off) and the other parts of the same file; one yes covers the file. */
function askPluginImport(plan, lines) {
  return new Promise(resolve => {
    const box = document.createElement('div'), add = (tag, text, className) => { const node = document.createElement(tag); node.textContent = text; if (className) node.className = className; box.append(node); return node; };
    add('p', 'This file carries plugins. A plugin is JavaScript the page runs (it can use fetch like any script of the page): read the code in the Plugins list after the import, and cancel if you do not trust the file.', 'cp-note ov-warning');
    const list = document.createElement('ul'); list.className = 'cfg-plugins';
    for (const row of plan.rows) { const item = document.createElement('li'); item.textContent = `${row.name} · ${row.chars} characters of code · ${row.replaces !== null ? `replaces the plugin "${row.replaces}"` : 'a new plugin'} · ${row.enabled ? 'starts on' : 'stays off'}`; list.append(item); }
    box.append(list); add('p', `The rest of the file follows this answer (${lines.filter(line => !/plugin/.test(line)).join(', ') || 'nothing else'}): all of it is applied, or none.`, 'cp-note');
    const bar = document.createElement('div'); bar.className = 'cfg-plugins-actions';
    const yes = document.createElement('button'), no = document.createElement('button'); yes.type = no.type = 'button'; yes.className = no.className = 'cp-button'; yes.textContent = 'Import and run the plugins'; no.textContent = 'Cancel'; bar.append(yes, no); box.append(bar);
    let answered = false; const answer = value => { if (answered) return; answered = true; resolve(value); modal.close(); };
    const modal = modalHost.open({ title: `Import ${plan.rows.length} ${plan.rows.length === 1 ? 'plugin' : 'plugins'}?`, size: 'medium', content: box, label: 'Configuration', onClose: () => { if (!answered) { answered = true; resolve(false); } } });
    yes.addEventListener('click', () => answer(true)); no.addEventListener('click', () => answer(false)); no.focus();
  });
}
function configurationNow(parts = null, skipped = []) {
  const name = state.inventory?.packageName ?? null;
  return buildConfigDocument({ device: deviceState.settings, plugins: pluginsPanel.list(), parts, skipped, pkg: name ? { name, mocks: mocksPanel.exportMocks(), blockedCalls: blockedPanel.exportRules(), methodReturns: overridesPanel.exportRows(), ignoredActivities: ignoredPanel.exportRows(), permissions: permissionsPanel.exportConfig() } : null });
}
/** The text of the export and what it holds in words. `parts`: limit it to some parts (MCP). */
function exportConfiguration(parts = null) {
  const skipped = [], doc = configurationNow(parts, skipped), lines = describeConfigDocument(doc);
  appendTrace(`Configuration exported: ${lines.join(', ') || 'nothing'}${skipped.length ? `; not written (not finished or not valid yet): ${skipped.join('; ').slice(0, 300)}` : ''}`);
  return { doc, text: serializeConfig(doc), lines, skipped, packageName: doc.package?.name ?? null };
}
/**
 * Applies a configuration (text or an object) as if the user had set each thing by hand: validated whole first (nothing is applied when anything is wrong), then each part replaces the
 * same part of the page, which shows it, saves it and gives it to the VM like its own control does. The per-app parts go to the app that is open (the document's package name is shown
 * when it is another). -> { ok, error } or { ok, applied: [text], from, packageName }
 */
async function importConfiguration(input, source = 'the file', { confirmPlugins = false } = {}) {
  const checked = parseConfigDocument(input);
  if (!checked.ok) return { ok: false, error: checked.error };
  const { doc, parts } = checked, name = state.inventory?.packageName ?? null;
  let plan = null;
  if (doc.plugins?.length) {   // JavaScript the page will run: never silent. The user confirms in the page (a function that asks), MCP states allowPlugins; one yes covers the whole file
    plan = planPluginImport(doc.plugins, pluginsPanel.list());
    if (plan.total > MAX_PLUGINS) return { ok: false, error: `The file's plugins would make ${plan.total} plugins; at most ${MAX_PLUGINS}. Nothing was changed.` };
    const allowed = typeof confirmPlugins === 'function' ? await confirmPlugins(plan, describeConfigDocument(doc, parts)) : confirmPlugins === true;
    if (!allowed) return { ok: false, refused: 'plugins', error: typeof confirmPlugins === 'function' ? 'You did not confirm the plugins. Nothing was changed.' : `This configuration carries ${doc.plugins.length} plugin${doc.plugins.length === 1 ? '' : 's'} (${doc.plugins.map(p => p.name).join(', ').slice(0, 200)}): JavaScript the page would run. Pass allowPlugins: true to import it, after reviewing the code. Nothing was changed.` };
  }
  if (doc.package && !name) return { ok: false, error: `This configuration has settings for the app ${doc.package.name}: open an app first (they are kept per app). Nothing was changed.` };
  if (doc.device) {
    applyDeviceSettings(sanitizeSettings(doc.device)); hostMapPanel.refresh(); permissionsPanel.refreshLocation();
    if (apkVM.worker) apkVM.setPermissions({ location: deviceState.settings.location }).catch(() => {});
  }
  if (doc.plugins) pluginsPanel.upsert(doc.plugins);
  if (doc.package?.mocks) mocksPanel.replaceMocks(doc.package.mocks);
  if (doc.package?.blockedCalls) blockedPanel.replaceAll(doc.package.blockedCalls);
  if (doc.package?.methodReturns) overridesPanel.replaceRows(doc.package.methodReturns);
  if (doc.package?.ignoredActivities) ignoredPanel.replaceRows(doc.package.ignoredActivities);
  if (doc.package?.permissions) permissionsPanel.replaceConfig(doc.package.permissions);
  const applied = describeConfigDocument(doc, parts), from = doc.package && doc.package.name !== name ? doc.package.name : null;
  if (plan) apkVM.noteConfigImport({ source, when: Date.now(), plugins: plan.rows.map(row => ({ name: row.name, chars: row.chars, replaced: row.replaces !== null })) }).catch(() => {});   // the VM's trace and Resumo (no app open: the page's trace only)
  appendTrace(`Configuration imported from ${source}: ${applied.join(', ')}${from ? ` (exported from ${from}, applied to ${name})` : ''}`);
  return { ok: true, applied, from, packageName: name };
}
{
  const status = text => { $('cfg-status').textContent = text; };
  $('cfg-export').addEventListener('click', () => {
    const { text, lines, skipped, packageName } = exportConfiguration(), blob = new Blob([text], { type: 'application/json' }), url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url; link.download = configFileName(packageName ?? 'device'); document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    status(`Exported ${lines.join(', ')}${skipped.length ? `. Not written because they are not finished or not valid yet: ${skipped.join('; ').slice(0, 200)}` : ''}. Not included: ${NOT_INCLUDED}.${packageName ? '' : ' Open an app to export what the Controls keep for it.'}`);
  });
  $('cfg-import').addEventListener('click', () => $('cfg-import-file').click());
  $('cfg-import-file').addEventListener('change', async () => {
    const file = $('cfg-import-file').files?.[0]; $('cfg-import-file').value = ''; if (!file) return;
    let text; try { text = await file.text(); } catch (error) { status(`The file could not be read: ${error?.message ?? error}`); return; }
    const result = await importConfiguration(text, file.name, { confirmPlugins: askPluginImport });
    status(result.ok ? `Imported from ${file.name}: ${result.applied.join(', ')}${result.from ? ` (exported from ${result.from}, applied to ${result.packageName})` : ''}. What it set is now active, as if you had set it by hand.` : `Not imported: ${result.error}`);
  });
}
mcpControls.blocks = {
  list: () => blockedPanel.list(),
  add(spec) { const result = blockedPanel.add(spec); if (result.errors.length) throw Object.assign(new Error(result.errors.map(error => error.message).join(' ')), { code: 'bad-args' }); appendTrace(`MCP (set_block): ${spec.scope ?? 'endpoint'} rule ${spec.host ?? spec.url ?? ''}`.slice(0, 300)); return { id: result.id }; },
  remove(id) { const removed = blockedPanel.remove(id); if (removed) appendTrace(`MCP (remove_block): ${id}`); return { removed }; },
};
mcpControls.config = {
  export(parts) { const { doc, lines, skipped } = exportConfiguration(parts); return { document: doc, includes: lines, ...(skipped.length ? { notWritten: skipped } : {}), notIncluded: NOT_INCLUDED }; },
  async import(document, { allowPlugins = false } = {}) { const result = await importConfiguration(document, 'MCP (import_config)', { confirmPlugins: allowPlugins === true }); if (!result.ok) throw Object.assign(new Error(result.error), { code: 'bad-args' }); return { imported: result.applied, ...(result.from ? { exportedFrom: result.from } : {}), packageName: result.packageName }; },
};
function tagDeviceSubtree(root, stripIds) {
  if (!root) return;
  const mark = (element) => {
    if (element.id) {
      element.dataset.devId = element.id;
      if (stripIds) element.removeAttribute('id');
    }
  };
  mark(root);
  root.querySelectorAll?.('[id]')?.forEach(mark);
}

function mountSlotDom(session, { primary = false } = {}) {
  if (!supportsFleetDom) { session.dom = $; return; }
  const stage = $('preview-stage');
  let deviceEl;
  if (primary) {
    deviceEl = $('android-device');
    tagDeviceSubtree(deviceEl, false);
  } else {
    deviceEl = cleanDeviceTemplate.cloneNode(true);
    tagDeviceSubtree(deviceEl, true);
  }
  const slot = document.createElement('div');
  slot.className = `device-slot${session === activeSession ? ' is-focused' : ''}`;
  slot.dataset.instanceId = session.id;
  const bar = document.createElement('div'); bar.className = 'device-slot-bar';
  const dot = document.createElement('span'); dot.className = 'device-slot-dot'; dot.dataset.status = 'idle';
  const title = document.createElement('span'); title.className = 'device-slot-title'; title.textContent = session.label;
  const app = document.createElement('span'); app.className = 'device-slot-app'; app.textContent = 'Idle';
  const acts = document.createElement('span'); acts.className = 'device-slot-actions';
  const solo = document.createElement('button'); solo.type = 'button'; solo.textContent = 'Solo'; solo.title = 'Focus and show only this device';
  const close = document.createElement('button'); close.type = 'button'; close.className = 'slot-close'; close.textContent = '×'; close.setAttribute('aria-label', `Close ${session.label}`); close.title = `Close ${session.label} and free its memory`;
  acts.append(solo, close);
  bar.append(dot, title, app, acts);
  if (primary) {
    deviceEl.parentNode?.insertBefore?.(slot, deviceEl);
    slot.append(bar, deviceEl);
  } else {
    slot.append(bar, deviceEl);
    const existing = stage?.querySelectorAll?.('.device-slot');
    const after = existing?.length ? existing[existing.length - 1] : null;
    if (after?.nextSibling) stage.insertBefore(slot, after.nextSibling);
    else stage?.insertBefore?.(slot, $('empty-preview') ?? null);
  }
  slot.addEventListener('pointerdown', () => { if (activeSession !== session) focusSession(session.id); }, true);
  solo.addEventListener('click', (event) => { event.stopPropagation(); focusSession(session.id); setStageMode('single'); });
  close.addEventListener('click', (event) => { event.stopPropagation(); closeSession(session.id); });
  slot.hidden = stageMode === 'single' && session !== activeSession;
  session.slotEl = slot; session.slotBar = bar; session.slotDotEl = dot; session.slotTitleEl = title; session.slotAppEl = app; session.slotSoloBtn = solo; session.slotCloseBtn = close;
  const slotDom = new Map();
  for (const el of slot.querySelectorAll?.('[data-dev-id]') ?? []) slotDom.set(el.dataset.devId, el);
  if (!slotDom.has('android-action-mode-layer')) {
    const modeLayer = slot.querySelector?.('.android-action-mode-layer');
    if (modeLayer) slotDom.set('android-action-mode-layer', modeLayer);
  }
  session.dom = (id) => DEVICE_DOM_IDS.has(id) ? (slotDom.get(id) ?? $(id)) : $(id);
  session.dom('debug-paused-overlay')?.querySelector('.dpo-resume')?.addEventListener('click', () => { if (session === activeSession) debugPausedView.resume?.(); });
}

function wireSessionVM(session) {
  const vm = session.vm, s = session.state;
  vm.onHeartbeat = beat => {
    if (session === activeSession && beat?.soft && s.mode === 'apk') setStatus(`Still running (${Math.round((beat.wallMs ?? 0) / 1000)} s) · the VM keeps advancing: ${(beat.stack ?? []).slice(0, 1).join('') || 'no Java stack'}`);
  };
  vm.onAppData = info => showAppData(info, session);
  vm.onMicrogData = statuses => showMicrogData(statuses, session);
  vm.onMicrogAccount = outcome => {
    accountUi(session).pending = false; accountUi(session).outcome = outcome ?? null;
    showMicrogAccount(session);
    appendTraceFor(session, outcome?.ok ? 'Add Google account (microG): microG added a Google account' : `Add Google account (microG): no account added (${outcome?.error ?? 'no answer'})`);
  };
  vm.onApiGaps = report => { s.apiGaps = report; };
  vm.onRecompositions = update => { if (session === activeSession) composeInspector.recomposed(update); };
  vm.onLogcat = message => {
    if (session === activeSession) {
      logcatPanel.push(message);
      s.logcatTotal = logcatPanel.total ?? s.logcatTotal;
      pluginHost.logcat(message);
      for (const watcher of adbLogcatWatchers) watcher();
    } else {
      s.logcatStore.apply(message);
      if (Array.isArray(message?.entries) && message.entries.length) s.logcatTotal = (s.logcatTotal ?? 0) + message.entries.length;
    }
  };
  vm.onNetlog = message => {
    if (session === activeSession) {
      netlogPanel.push(message);
      pluginHost.netlog(message);
    } else {
      s.netlogStore.apply(message);
    }
  };
  vm.onMethodHookCalls = message => { if (session === activeSession) pluginHost.hookCalls(message); };
  vm.onNetRoute = message => { if (session === activeSession) netRoutes.fromVm(message); };
  vm.onGlFrame = frame => session.glSurfaces.frame(frame);
  vm.onDebugEvent = event => { if (session === activeSession) { codeTool.handleDebugEvent(event); pluginHost.debugEvent(event); } };
}

const appPalette = createAppPalette({ origin: () => activeDom('android-screen') });   // src/app-palette.js: the page in the open app's colours
window.apkLabPalette = appPalette;   // test and console access: .state

function mountSessionUI(session, { primary = false } = {}) {
  mountSlotDom(session, { primary });
  const s = session.state, ds = session.deviceState;
  session.deviceView = createDeviceView({
    $: session.dom, state: s, deviceState: ds, frameMeter: session.frameMeter,
    hideError: () => { if (session === activeSession) hideError(); },
    appendTrace: msg => appendTraceFor(session, msg),
    updateTrace: snap => updateTraceFor(session, snap),
    reportAPKError: (err, title, opts) => reportAPKErrorFor(session, err, title, opts),
    beginOperation: msg => beginOperationFor(session, msg),
    finishOperation: tok => finishOperationFor(session, tok),
    notifyParent: (t, d) => { if (session === activeSession) notifyParent(t, d); },
    clickView: id => (session === activeSession ? clickView(id) : clickViewFor(session, id)),
    hooks: {
      cameraSurface(element, info) { if (session === activeSession) cameraLab.bindSurface(element, info); },
      glSurface(element, info) { session.glSurfaces.bind(element, info); },
      navigationChanged() {},
      closed() {
        session.taskSwitcher?.closed();
        if (session === activeSession) {
          orientationLock.reset();
          if (s.mode === 'apk') { setStatus('App ended · no active Activity'); $('runtime-badge').className = 'runtime-badge'; $('runtime-badge').innerHTML = '<span></span> ENDED'; s._lastBadgeKey = null; }
        }
        fleetUI?.syncSlotBar?.(session);
      },
      rendered(snapshot, composeReady) {
        const active = session === activeSession, now = globalThis.performance?.now?.() ?? Date.now();
        const chromeDue = !s._lastChromeAt || now - s._lastChromeAt >= 250 || s._lastActivity !== snapshot.activityName;
        if (chromeDue) { s._lastChromeAt = now; s._lastActivity = snapshot.activityName; }
        if (active) {
          showScreenReady(snapshot.screenReady); showWarmup(snapshot.warmup);
          if (snapshot.adsState !== undefined) {
            const prevLen = s.adsState?.events?.length ?? -1;
            const prevLast = s.adsState?.events?.[prevLen - 1]?.id ?? -1;
            const nextLen = snapshot.adsState?.events?.length ?? 0;
            const nextLast = snapshot.adsState?.events?.[nextLen - 1]?.id ?? -1;
            if (chromeDue || prevLen !== nextLen || prevLast !== nextLast || s.adsState?.initialized !== snapshot.adsState?.initialized) {
              s.adsState = snapshot.adsState;
              adsPanel.updateState(snapshot.adsState);
            }
          }
          if (chromeDue) {
            overridesPanel.hits(snapshot.methodOverrides); methodHooksPanel.update(snapshot.methodHooks); netRoutes.update(snapshot.netRoutes);
            microgEntriesPanel.update(snapshot.deviceOptions?.microg?.entryPoints ?? null);
            microgServicesPanel.update(snapshot.deviceOptions?.microg?.services ?? null, s.loadedMicrog);
            ignoredPanel.hits(snapshot.ignoredActivities); mocksPanel.hits(snapshot.endpointMocks); blockedPanel.hits(snapshot.blockedCalls); hostMapPanel.hits(snapshot.hostMap);
            if (snapshot.harReplay) harReplayPanel.updateStatus(snapshot.harReplay);
            updateMemoryMeter(snapshot.vmHealth); showCoreUsage(snapshot.vmHealth);
          }
          if (!$('empty-preview').hidden) $('empty-preview').hidden = true;
        }
        session.taskSwitcher?.sync(snapshot, s.inventory);
        hideBootFor(session, { force: true });
        s.lastSnapshot = snapshot;
        redrawLayoutBoundsFor(session);
        syncFrameGraphFor(session);
        if (snapshot.vmHealth) {
          const prevIdent = s.lastVmHealth?.clientIdentity ?? null, nextIdent = snapshot.vmHealth.clientIdentity ?? null;
          s.lastVmHealth = snapshot.vmHealth;
          if (active && nextIdent !== prevIdent && JSON.stringify(nextIdent) !== JSON.stringify(prevIdent)) showClientCertState();
        }
        if (snapshot.vmHealth?.renderer) {
          s.rendererStatus = snapshot.vmHealth.renderer;
          if (active) showRendererStatus(snapshot.vmHealth.renderer, true);
        }
        if (active) { composeInspector.rendered(snapshot); pluginHost.snapshot(snapshot); }
        if (snapshot.droppedEvent) appendTraceFor(session, `Event dropped: View ${snapshot.droppedEvent.id} (${snapshot.droppedEvent.type}) no longer exists in the VM.`);
        if ((snapshot.vmHealth?.oomCount ?? 0) > (s.oomSeen ?? 0)) {
          s.oomSeen = snapshot.vmHealth.oomCount;
          appendTraceFor(session, `OutOfMemoryError: ${snapshot.vmHealth.lastOom?.reason} (${snapshot.vmHealth.liveObjects} live objects)`);
          if (active) setStatus(`java.lang.OutOfMemoryError in the VM (${snapshot.vmHealth.liveObjects} live objects, limit ${snapshot.vmHealth.limit})`, 'error');
        }
        if (active && s.mode === 'apk') {
          const title = snapshot.activityName?.split('.').pop() || s.inventory?.packageName || 'Local APK';
          if (s._lastActivityTitle !== title) { s._lastActivityTitle = title; $('preview-name').textContent = title; }
          const badgeKey = composeReady === false ? 'started' : 'running';
          if (s._lastBadgeKey !== badgeKey) {
            if (badgeKey === 'started') {
              $('runtime-badge').className = 'runtime-badge'; $('runtime-badge').innerHTML = '<span></span> STARTED';
              setStatus('Activity started · composition has no accessible, drawn content yet');
            } else {
              $('runtime-badge').className = 'runtime-badge running'; $('runtime-badge').innerHTML = '<span></span> RUNNING';
              setStatus('Activity running · interact with the UI', 'ok');
            }
            s._lastBadgeKey = badgeKey;
          }
        }
        session.taskSwitcher?.restate();
        if (active) orientationLock.show(s.mode === 'apk' && !snapshot.closed && !snapshot.navigation?.taskInBackground ? snapshot.orientationLock : null);
        if (chromeDue) fleetUI?.syncSlotBar?.(session);
      },
    },
  });
  session.deviceView.bindVM(session.vm);
  wireSessionVM(session);
  session.taskSwitcher = createTaskSwitcher({
    dismiss: () => dismissAppFor(session),
    opening: () => !!s.opening,
    headless: () => headlessForLoad(ds.settings),
    shelf: {
      open: id => openSavedAppFor(session, id),
      remove: item => removeSavedApp(item),
      hasPackage: item => !!s.inventory && (item.current || item.id === s.shelfId),
      package: () => { if (session !== activeSession) focusSession(session.id); return showPackageWindow(); },
    },
    onInfo: info => { s.launcherInfo = { inventory: s.inventory, info }; describeSavedApp(session); if (session === activeSession) appInfo.render(); },
    onIcon: url => {
      if (url) { if (s.opening) s.paletteAfterOpen = url; else if (session === activeSession) appPalette.fromURL(url); }
      if (s.bootVisible) showBootIconFor(session, url);
    },
    $: session.dom, vm: () => s.runtime,
    render: snapshot => renderSessionSnapshot(session, snapshot),
    back: () => backAPKFor(session),
    relaunch: () => runAPKFor(session),
    canGoBack: () => !!s.canGoBack,
    busy: () => s.busy || !s.runtime,
    begin: message => beginOperationFor(session, message),
    finish: token => finishOperationFor(session, token),
    report: (message, error) => { if (error) reportAPKErrorFor(session, error, 'Device navigation'); else appendTraceFor(session, message); },
    announce: mode => {
      if (session === activeSession) syncHomeButton();
      if (session !== activeSession || s.mode !== 'apk' || !['overview', 'home', 'closed'].includes(mode)) return;
      setStatus(mode === 'closed' ? 'App ended · tap its icon to open it again' : 'App in the background (onPause, onStop) · tap to go back');
      $('runtime-badge').className = 'runtime-badge'; $('runtime-badge').innerHTML = mode === 'closed' ? '<span></span> ENDED' : '<span></span> PAUSED';
    },
  });
}

mountSessionUI(primarySession, { primary: true });
if ($('preview-stage')) $('preview-stage').dataset.deviceCount = String(sessions.length);
deviceView = primarySession.deviceView;
taskSwitcher = primarySession.taskSwitcher;
function renderSessionSnapshot(session, snapshot) {
  if (!session || !snapshot) return;
  if (stageMode === 'single' && session !== activeSession) {
    session.state.pendingHiddenSnapshot = snapshot;
    session.state.lastSnapshot = snapshot;
    session.state.lastVmHealth = snapshot.vmHealth ?? session.state.lastVmHealth;
    return;
  }
  session.state.pendingHiddenSnapshot = null;
  return session.deviceView?.renderSnapshot(snapshot);
}
function renderSnapshot(snapshot) { return renderSessionSnapshot(activeSession, snapshot); }
function flushPendingInputs() { return deviceView.flushPendingInputs(); }
function updateSystemBarIcons() { return deviceView.updateSystemBarIcons(); }

function refitSession(session) {
  if (!session?.deviceView) return;
  if (session.deviceState.bars) session.deviceView.fitDevice(session.deviceState.bars.widthDp, session.deviceState.bars.heightDp);
  else { const d = resolveDevice(session.deviceState.settings); session.deviceView.fitDevice(d.widthDp, d.heightDp); }
}
function refitAllDevices() {
  for (const s of sessions) {
    if (stageMode === 'grid' || s === activeSession) refitSession(s);
  }
}

function setStageMode(mode) {
  stageMode = mode === 'grid' ? 'grid' : 'single';
  const stage = $('preview-stage');
  if (stage) { stage.dataset.stageMode = stageMode; stage.dataset.deviceCount = String(sessions.length); }
  for (const s of sessions) {
    if (s.slotEl) s.slotEl.hidden = stageMode === 'single' && s !== activeSession;
    if (stageMode === 'grid' && s.state.pendingHiddenSnapshot) {
      const pending = s.state.pendingHiddenSnapshot; s.state.pendingHiddenSnapshot = null;
      s.deviceView?.renderSnapshot(pending);
    }
  }
  fleetUI?.render?.();
  syncHomeButton();
  refitAllDevices();
}

function focusSession(id) {
  const next = sessions.find(s => s.id === id);
  if (!next || next === activeSession) return;
  const prev = activeSession;
  activeSession = next;
  state = next.state;
  deviceState = next.deviceState;
  deviceView = next.deviceView;
  taskSwitcher = next.taskSwitcher;
  glSurfaces = next.glSurfaces;
  frameMeter = next.frameMeter;
  window.apkLabFrameMeter = frameMeter;

  for (const s of sessions) {
    if (s.slotEl) {
      s.slotEl.classList.toggle('is-focused', s === next);
      s.slotEl.hidden = stageMode === 'single' && s !== next;
    }
  }

  writeDevicePanel(deviceState.settings);
  updateVmMemoryHint();
  updateIdentityNote(deviceState.settings);
  updateCustomIdentityHint(deviceState.settings);
  updateMicrogHint(deviceState.settings);
  showRealThreadsStatus(deviceState.settings);
  showRendererStatus(state.rendererStatus ?? null);
  showAppData(state.lastAppData ?? null, next);
  showMicrogData(state.lastMicrogData ?? null, next);
  showMicrogAccount(next);

  logcatPanel.setStore(state.logcatStore, { total: state.logcatTotal ?? 0 });
  netlogPanel.setStore(state.netlogStore);
  flushTraceFor(next);

  showInventory(state.inventory ?? { unsupportedFeatures: [] });
  appInfo.render();
  if (state.lastVmHealth) { updateMemoryMeter(state.lastVmHealth); showCoreUsage(state.lastVmHealth); }
  else { if ($('memory-meter')) $('memory-meter').hidden = true; showCoreUsage(null); }
  showScreenReady(state.lastSnapshot?.screenReady ?? null);
  showWarmup(state.lastSnapshot?.warmup ?? null);
  showClientCertState();
  orientationLock.show(state.mode === 'apk' && state.lastSnapshot && !state.lastSnapshot.closed && !state.lastSnapshot.navigation?.taskInBackground ? state.lastSnapshot.orientationLock : null);

  clearInterval(state.operationTimer);
  if (state.busy || state.opening) {
    $('operation-panel').hidden = false;
    $('operation-message').textContent = state.opening ? OPENING_MESSAGE[state.opening.stage] : (state.operationMessage || 'Working in the Worker…');
    $('operation-progress').removeAttribute('value');
    const started = state.opening?.startedAt ?? (state.operationStartedAt || performance.now());
    const tick = () => { if (activeSession === next) $('operation-detail').textContent = `${Math.floor((performance.now() - started) / 1000)} s`; };
    tick();
    state.operationTimer = setInterval(tick, 1000);
  } else {
    $('operation-panel').hidden = true;
  }
  setBusyFor(next, !!state.busy);

  const inv = state.inventory;
  permissionsPanel?.detach(); filesPanel?.detach(); appDataPanel?.reset(); cameraLab?.detach();
  microgEntriesPanel?.reset(); overridesPanel?.detach(); methodHooksPanel?.vmEnded(); codeTool?.vmEnded();
  ignoredPanel?.detach(); mocksPanel?.detach(); blockedPanel?.detach();
  adsPanel?.updateState(state.adsState ?? null);
  if (state.runtime && inv) {
    permissionsPanel?.attach(inv); filesPanel?.attach(); cameraLab?.attach();
    overridesPanel?.attach(inv); methodHooksPanel?.attach(inv); codeTool?.vmAttached(inv);
    ignoredPanel?.attach(inv); mocksPanel?.attach(inv); blockedPanel?.attach(inv);
    netRoutes?.attach?.().catch(() => {});
  }
  pluginHost?.vmChanged?.();
  if (state.runtime) syncLogcatStreaming(true, next).catch(() => {});
  composeInspector.reset();
  if (state.apkRunning && state.lastSnapshot) composeInspector.rendered(state.lastSnapshot);

  switchMode('apk');
  if (prev?.deviceState?.settings?.frameGraph !== next.deviceState.settings.frameGraph || state.lastSnapshot) {
    redrawLayoutBoundsFor(next);
    syncFrameGraphFor(next);
  }
  next.state._lastBadgeKey = null; next.state._lastActivityTitle = null;
  if (state.pendingHiddenSnapshot) {
    const pending = state.pendingHiddenSnapshot; state.pendingHiddenSnapshot = null;
    next.deviceView?.renderSnapshot(pending);
  }
  fleetUI?.render?.();
  syncHomeButton();
  refitAllDevices();
}

function spawnDevice(profileId = DEFAULT_PROFILE_ID) {
  const profile = fleetStore.get(profileId) ?? fleetStore.get(DEFAULT_PROFILE_ID) ?? fleetStore.list()[0];
  const slotIndex = nextSlotIndex(profile.id, sessions);
  const next = makeSessionObject(profile, slotIndex);
  attachFrameMeter(next);
  sessions.push(next);
  mountSessionUI(next, { primary: false });
  showDeviceHomeFor(next, 'idle');
  refreshShelf();
  if (sessions.length > 1) stageMode = 'grid';
  const stage = $('preview-stage');
  if (stage) { stage.dataset.stageMode = stageMode; stage.dataset.deviceCount = String(sessions.length); }
  focusSession(next.id);
  setStageMode(stageMode);
  return next;
}

function closeSession(id) {
  if (sessions.length <= 1) return false;
  const idx = sessions.findIndex(s => s.id === id);
  if (idx < 0) return false;
  const target = sessions[idx];
  clearInterval(target.state.operationTimer);
  clearTimeout(target.state.bootTimer);
  clearInterval(target.frameGraphTimer);
  clearInterval(target.deviceState.clockTimer);
  target.state.abortController?.abort?.();
  try { target.vm.cancel(); } catch {}
  try { target.deviceView?.resetWebViews?.(); } catch {}
  try { target.deviceView?.dispose?.(); } catch {}
  target.slotEl?.remove?.();
  sessions.splice(idx, 1);
  if (sessions.length === 1) stageMode = 'single';
  const stage = $('preview-stage');
  if (stage) { stage.dataset.stageMode = stageMode; stage.dataset.deviceCount = String(sessions.length); }
  if (activeSession === target) {
    const fallback = sessions[Math.min(idx, sessions.length - 1)];
    focusSession(fallback.id);
  } else {
    for (const s of sessions) if (s.slotEl) s.slotEl.hidden = stageMode === 'single' && s !== activeSession;
    fleetUI?.render?.();
    refitAllDevices();
  }
  return true;
}

// "−  70%  +" over the stage's top right corner (src/device-zoom.js): fits every visible device on the stage.
const refitDevice = refitAllDevices;
const deviceZoom = createDeviceZoom({ stage: $('preview-stage'), deviceState, refit: refitAllDevices, shownScale: () => Number(activeDom('android-device')?.style?.getPropertyValue?.('--scale')) || 0.7 });
if (typeof ResizeObserver === 'function' && $('preview-stage')) new ResizeObserver(() => { const stage = $('preview-stage'); stage.style.setProperty('--stage-h', `${stage.clientHeight}px`); deviceZoom?.sync(); refitAllDevices(); }).observe($('preview-stage'));
createDeviceFullscreen({ stage: $('preview-stage'), openButton: $('fullscreen-button'), closeButton: $('fullscreen-close'), deviceState, refit: refitAllDevices });   // "Full screen" (src/device-fullscreen.js): CSS scale only
const customScreenPanel = createCustomScreenPanel({ $ });   // "Screen" -> "Custom" (src/custom-screen-panel.js)
// ---- Virtual device settings panel ("Virtual device") ----
// Language and Region of the device: the locale is language-REGION (any ISO 3166 country with any of these languages: en-BR, pt-PT ...). Names come from the browser's Intl.DisplayNames.
const DEVICE_LANGUAGE_CODES = ['en', 'pt', 'es', 'fr', 'de', 'it', 'nl', 'pl', 'ru', 'tr', 'ar', 'he', 'hi', 'ja', 'ko', 'zh'];
const displayName = (type, code) => { try { return new Intl.DisplayNames(['en-US'], { type }).of(code) ?? code; } catch { return code; } };
const capital = text => text.charAt(0).toLocaleUpperCase('en-US') + text.slice(1);
const DEVICE_LANGUAGES = DEVICE_LANGUAGE_CODES.map(code => [code, `${capital(displayName('language', code))}${code === 'ar' || code === 'he' ? ' (RTL)' : ''}`]);
const DEVICE_REGIONS = Object.keys(ISO_COUNTRIES).map(code => [code, `${displayName('region', code)} (${code})`]).sort((a, b) => a[1].localeCompare(b[1], 'en-US'));
const DEVICE_ZONES = [['', 'Follow the browser'], ['America/Sao_Paulo', 'São Paulo (UTC−3)'], ['UTC', 'UTC'], ['America/New_York', 'New York'], ['Europe/London', 'London'], ['Europe/Paris', 'Paris'], ['Asia/Kolkata', 'India (UTC+5:30)'], ['Asia/Tokyo', 'Tokyo'], ['Australia/Sydney', 'Sydney']];
const DEVICE_SCREENS = [['phone', 'Phone · 411 × 914 dp'], ['compact', 'Compact · 360 × 800 dp'], ['large', 'Large · 412 × 892 dp'], ['small', 'Small · 320 × 640 dp'], ['tablet', 'Tablet · 800 × 1280 dp'], ['custom', 'Custom…']];
const fillSelect = (select, entries) => { select.replaceChildren(...entries.map(([value, label]) => { const option = document.createElement('option'); option.value = value; option.textContent = label; return option; })); };
/** The line under Dispositivo › Proxy: whether what is typed is in use, off, or refused (and so off). */
let proxyTyping = false;   // the Proxy field's own input is being applied: writeDevicePanel leaves the field as typed
/** The On/Off pill of the mTLS field and the line under it: what is configured and what the running app did with it (vmHealth.clientIdentity). */
function showClientCertState() {
  const pill = $('dev-client-cert-state'), note = $('dev-client-cert-status'); if (!pill || !note) return;
  const hosts = ($('dev-client-cert')?.value ?? '').split(/[\s,]+/).filter(Boolean), proxyText = $('dev-proxy')?.value ?? '', proxyUrl = effectiveProxy(proxyState(proxyText).state === 'on' ? proxyText : '', relayDetection()).url;
  const { state: shown, label, text } = clientIdentityStatus({ hosts, auto: $('dev-client-cert-auto')?.checked !== false, proxyUrl, entries: state.lastVmHealth?.clientIdentity ?? null });
  pill.textContent = label; pill.dataset.state = shown; note.textContent = text; note.dataset.state = shown === 'error' ? 'error' : shown === 'ok' ? 'ok' : shown === 'warn' ? 'warn' : '';
}
function relayCommandText() {
  const port = relayPortFromProxy($('dev-proxy')?.value ?? deviceState.settings?.network?.proxyUrl ?? '');
  const adb = $('relay-cmd-adb')?.checked === true;
  const href = document?.baseURI || location.href;
  const origin = location.origin && location.origin !== 'null' ? location.origin : null;
  return relayStartCommand({ scriptUrl: relayScriptUrl(href), origin, port, adb });
}
function renderRelayCommand() {
  const code = $('relay-cmd-text'); if (!code) return;
  code.textContent = relayCommandText();
}
function showProxyState() {
  const note = $('dev-proxy-note'); if (!note) return; const { state: shown, text, action } = proxyState($('dev-proxy')?.value ?? '', relayDetection(), { inUse: state.apkRunning ? state.runProxy ?? null : null });
  note.textContent = text; note.dataset.state = shown === 'refused' ? 'error' : shown === 'on' || shown === 'auto' ? 'ok' : '';
  if (action === 'look' && typeof document?.createElement === 'function') { const button = document.createElement('button'); button.type = 'button'; button.className = 'cp-button'; button.textContent = 'Look for the relay'; button.addEventListener('click', () => { relayDetector.check({ gesture: true, maxAgeMs: 0 }).catch(() => {}); }); note.append(' ', button); }
  renderRelayCommand(); showClientCertState(); showRelayChannelState();
}
/** The line under "Parallel relay channel" (src/relay-mux.js): off, on, or on but without a relay to carry it. */
function showRelayChannelState() { const note = $('dev-relay-channel-note'); if (!note) return; const { state, text } = relayChannelState($('dev-relay-channel')?.checked === true, $('dev-proxy')?.value ?? '', relayDetection()); note.textContent = text; note.dataset.state = state === 'warn' ? 'warn' : state === 'on' ? 'ok' : ''; }
// The APK Lab Relay found by itself (src/relay-detect.js): the device's Proxy while the field is empty. Looked for on load, when Device opens, and before an APK is loaded or
// launched; the proxy a run was given is state.runProxy (recorded in the execution log), changed only at a load, a launch or a device change, never mid-exchange.
const relayDetector = createRelayDetector({ onChange: detection => { try { showProxyState(); } catch { /* the panel is not built yet */ } if (detection?.found) { try { relayAdb.nudge(); } catch { /* not created yet */ } } } });
function relayDetection() { try { return relayDetector.state; } catch { return null; } }   // null while the detector is not created yet (early callers)
/** The proxy the device uses for these settings: the field (custom), else the relay found by itself, else none. */
function proxyInUse(settings = deviceState.settings) { return effectiveProxy(settings?.network?.proxyUrl, relayDetection()); }
/** The device model for the VM, with the proxy in use. */
function vmDevice(settings) { const proxy = proxyInUse(settings); return deviceForVM({ ...settings, network: { ...settings.network, proxyUrl: proxy.url } }); }
/** Look for the relay again (cheap: a fresh answer is reused, the probe is bounded); never fails a run. */
async function refreshRelay() { try { await relayDetector.check(); } catch { /* no relay then */ } }
/** Before a launch: a relay that started (or stopped) since the APK was loaded becomes the device's proxy now, before any code of the app runs, and the log says so. */
async function syncRunProxy() {
  await refreshRelay();
  const proxy = proxyInUse(); if (!state.runtime || proxy.url === (state.runProxy?.url ?? '')) return;
  try { await state.runtime.setDevice(vmDevice(deviceState.settings)); state.runProxy = proxy; appendTrace(`${describeProxyForTrace(proxy)}; set before the launch`); showProxyState(); }
  catch (error) { appendTrace(`Network proxy: not changed before the launch (${error?.message ?? error})`); }
}
relayDetector.check().catch(() => {});
$('cp-sec-network')?.addEventListener('toggle', () => { if ($('cp-sec-network').open) refreshRelay(); });
{
  let relayCopyPending = false, relayCopyTimer = 0;
  renderRelayCommand();
  $('relay-cmd-adb')?.addEventListener('change', () => renderRelayCommand());
  $('relay-copy')?.addEventListener('click', async () => {
    const text = relayCommandText(), button = $('relay-copy'), code = $('relay-cmd-text');
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch { /* no clipboard permission: select the text instead */ }
    if (!copied && code && typeof document?.createRange === 'function') {
      const range = document.createRange(); code.textContent = text; range.selectNodeContents(code);
      const selection = typeof getSelection === 'function' ? getSelection() : null;
      selection?.removeAllRanges?.(); selection?.addRange?.(range);
    }
    relayCopyPending = true;
    clearTimeout(relayCopyTimer);
    button.textContent = copied ? 'Copied' : 'Selected: Ctrl+C';
    relayCopyTimer = setTimeout(() => { button.textContent = 'Copy command'; }, 1800);
  });
  const checkAfterReturn = () => {
    if (!relayCopyPending && !$('cp-sec-network')?.open) return;
    if (relayDetection()?.found) { relayCopyPending = false; return; }
    relayDetector.check({ maxAgeMs: 0 }).then(result => { if (result?.found) relayCopyPending = false; }).catch(() => {});
  };
  document.addEventListener?.('visibilitychange', () => { if (document.visibilityState === 'visible') checkAfterReturn(); });
  window.addEventListener?.('focus', checkAfterReturn);
}
function writeDevicePanel(settings) {
  $('dev-screen').value = settings.screen; $('dev-orientation').value = settings.orientation; $('dev-font').value = String(settings.fontScale); $('dev-font-out').textContent = `${settings.fontScale.toFixed(2)}×`;
  { const [language, region] = String(settings.locale).split('-'); $('dev-locale').value = language; if ($('dev-region')) $('dev-region').value = region; } $('dev-dark').checked = settings.darkTheme; $('dev-animator').value = String(settings.animatorScale); $('dev-hour24').checked = settings.hour24; $('dev-tz').value = settings.timeZone;
  $('dev-battery').value = String(settings.battery.level); $('dev-battery-out').textContent = `${settings.battery.level}%`; $('dev-charging').checked = settings.battery.charging; $('dev-network').value = settings.connectivity; { const cond = sanitizeNetworkCondition(settings.network?.condition); if ($('dev-net-condition')) $('dev-net-condition').value = cond.profile; if ($('dev-net-condition-custom')) $('dev-net-condition-custom').hidden = cond.profile !== 'custom'; if ($('dev-net-latency') && document.activeElement !== $('dev-net-latency')) $('dev-net-latency').value = String(cond.latencyMs); if ($('dev-net-bandwidth') && document.activeElement !== $('dev-net-bandwidth')) $('dev-net-bandwidth').value = String(cond.bandwidthKbps); if ($('dev-net-loss') && document.activeElement !== $('dev-net-loss')) $('dev-net-loss').value = String(cond.packetLossPct); } $('dev-nav').value = settings.navigation; { const all = settings.network.allowedHosts.includes('*'); $('dev-hosts-all').checked = all; $('dev-hosts').disabled = all; $('dev-hosts').value = all ? '*' : settings.network.allowedHosts.join(', '); } $('dev-layout-bounds').checked = !!settings.layoutBounds; $('dev-frame-graph').checked = !!settings.frameGraph; if (!proxyTyping) $('dev-proxy').value = settings.network.proxyUrl; if ($('dev-client-cert')) $('dev-client-cert').value = (settings.network.clientCertHosts ?? []).join(', '); if ($('dev-client-cert-auto')) $('dev-client-cert-auto').checked = settings.network.clientCertAuto !== false; if ($('dev-relay-channel')) $('dev-relay-channel').checked = settings.network.relayChannel === true; showProxyState();   /* not from its own typing: a URL half typed (or refused) is not kept, and rewriting the field erased it; the line under it says what is in use */ if ($('vm-memory')) $('vm-memory').value = String(settings.memoryMiB); writeCoreMemory(settings.coreMemory);
  if ($('vm-event-time')) $('vm-event-time').value = String(settings.eventSeconds ?? 0);
  if ($('vm-renderer')) $('vm-renderer').value = settings.renderer ?? 'gpu'; showEngine(settings);
  if ($('vm-headless-render')) { $('vm-headless-render').checked = headlessForLoad(settings); $('vm-headless-render').disabled = URL_HEADLESS !== null; }
  if ($('vm-raster-scale')) $('vm-raster-scale').value = String(settings.raster?.motionScale ?? 1); if ($('vm-raster-still')) $('vm-raster-still').value = String(settings.raster?.stillScale ?? 1); if ($('vm-raster-navigation')) $('vm-raster-navigation').checked = settings.raster?.navigation === true;
  customScreenPanel.write(settings);
  if ($('dev-arm64')) $('dev-arm64').checked = settings.arm64Native === true;
  if ($('dev-arm64-translate')) $('dev-arm64-translate').checked = settings.arm64Translate !== false;
  if ($('dev-gles-cpu')) $('dev-gles-cpu').checked = settings.glesCpu === true;
  if ($('dev-microg')) $('dev-microg').checked = settings.microg === true; updateMicrogHint(settings); customIdentityPanel().write(settings.customIdentity); updateCustomIdentityHint(settings); updateIdentityNote(settings); microgServicesPanel.write(settings);
  if ($('vm-hardware-window')) $('vm-hardware-window').checked = settings.hardwareWindow !== false;
  if ($('vm-scheduling-25')) $('vm-scheduling-25').checked = settings.schedulingOf25 === true;
  if ($('vm-prepare-last-run')) $('vm-prepare-last-run').checked = settings.prepareFromLastRun !== false;
  if ($('vm-load-image')) $('vm-load-image').checked = settings.loadImage === true;
  if ($('vm-real-threads')) { $('vm-real-threads').checked = realThreadsForLoad(); $('vm-real-threads').disabled = URL_REAL_THREADS !== null; }
  showRealThreadsStatus(settings);
  const device = resolveDevice(settings); $('device-summary').textContent = `${device.widthDp} × ${device.heightDp} · ${settings.orientation === 'landscape' ? 'landscape' : 'portrait'}`;
}
function readDevicePanel() {
  return sanitizeSettings({ screen: $('dev-screen').value, customScreen: customScreenPanel.read(deviceState.settings.customScreen), orientation: $('dev-orientation').value, fontScale: Number($('dev-font').value), locale: `${$('dev-locale').value}-${$('dev-region')?.value || 'US'}`, darkTheme: $('dev-dark').checked, animatorScale: Number($('dev-animator').value),
    hour24: $('dev-hour24').checked, timeZone: $('dev-tz').value, battery: { level: Number($('dev-battery').value), charging: $('dev-charging').checked }, connectivity: $('dev-network').value, navigation: $('dev-nav').value, layoutBounds: $('dev-layout-bounds').checked, frameGraph: $('dev-frame-graph').checked, arm64Native: $('dev-arm64')?.checked === true, arm64Translate: $('dev-arm64-translate')?.checked !== false, glesCpu: $('dev-gles-cpu')?.checked === true, hardwareWindow: $('vm-hardware-window') ? $('vm-hardware-window').checked : true, schedulingOf25: $('vm-scheduling-25') ? $('vm-scheduling-25').checked : false, prepareFromLastRun: $('vm-prepare-last-run') ? $('vm-prepare-last-run').checked : true, microg: $('dev-microg')?.checked === true, microgServices: microgServicesPanel.read(), customIdentity: customIdentityPanel().read(), loadImage: $('vm-load-image')?.checked === true, realThreads: URL_REAL_THREADS !== null ? deviceState.settings?.realThreads === true : $('vm-real-threads')?.checked === true, eventSeconds: Number($('vm-event-time')?.value ?? 0), raster: { motionScale: Number($('vm-raster-scale')?.value ?? 0.5), navigation: $('vm-raster-navigation')?.checked === true, stillScale: Number($('vm-raster-still')?.value ?? 1) }, renderer: $('vm-renderer')?.value ?? 'gpu', headlessRender: URL_HEADLESS !== null ? deviceState.settings?.headlessRender === true : $('vm-headless-render')?.checked === true, engine: URL_ENGINE ? deviceState.settings?.engine ?? DEFAULT_ENGINE : $('vm-engine')?.value ?? DEFAULT_ENGINE, coreMemory: readCoreMemory(), network: { allowedHosts: $('dev-hosts-all').checked ? ['*'] : $('dev-hosts').value.split(/[\s,]+/).filter(host => host !== '*'), proxyUrl: $('dev-proxy').value, hostMap: deviceState.settings.network?.hostMap ?? [], clientCertHosts: ($('dev-client-cert')?.value ?? '').split(/[\s,]+/).filter(Boolean), clientCertAuto: $('dev-client-cert-auto') ? $('dev-client-cert-auto').checked : true, relayChannel: $('dev-relay-channel')?.checked === true, condition: sanitizeNetworkCondition({ profile: $('dev-net-condition')?.value ?? 'normal', latencyMs: $('dev-net-latency')?.value ?? 0, bandwidthKbps: $('dev-net-bandwidth')?.value ?? 0, packetLossPct: $('dev-net-loss')?.value ?? 0 }) }, memoryMiB: Number($('vm-memory')?.value ?? 0), location: deviceState.settings.location, ads: deviceState.settings.ads });
}
// "VM memory": the Java heap budget (object limit) used at the next load; the VM limit of each step is memoryBudget({ override }).maxHeapObjects, the same rule the Worker applies (heapLimitFor).
const vmMemoryLabel = mibValue => { const { maxHeapObjects } = memoryBudget({ override: mibValue }); return `${mibValue >= 1024 ? `${mibValue / 1024} GiB` : `${mibValue} MiB`} · ${maxHeapObjects.toLocaleString('en-US')} objects`; };
function initVmEventTime() {
  const select = $('vm-event-time'); if (!select) return;
  fillSelect(select, [['0', 'Automatic (default) · 25 s per event'], ...EVENT_SECONDS_STEPS.map(value => [String(value), value >= 120 ? `${value / 60} min per event` : `${value} s per event`])]);
}
function initVmMemory() {
  const select = $('vm-memory'); if (!select) return;
  const auto = memoryBudget({ deviceMemory: globalThis.navigator?.deviceMemory ?? null });
  fillSelect(select, [['0', `Automatic (default) · ${auto.budgetMiB} MiB · ${auto.maxHeapObjects.toLocaleString('en-US')} objects`], ...MEMORY_STEPS_MIB.map(value => [String(value), vmMemoryLabel(value)])]);
  const device = globalThis.navigator?.deviceMemory; $('vm-memory-device').textContent = device != null ? `This browser reports ${device} GiB of device memory.` : 'This browser does not report the device memory.';
}
// "Rendering": the backend in use (the GPU's name when the browser exposes it) and why the GPU is not in use after a fallback.
let rendererShown = '';
function showRendererStatus(status, fromSnapshot = false) {
  const note = $('vm-renderer-status'); if (!note) return;
  const key = status ? `${status.requested}|${status.active}|${status.reason ?? ''}|${status.gpuRenderer ?? ''}` : ''; if (fromSnapshot && key === rendererShown) return;
  if (status?.reason && status.reason !== rendererShown.split('|')[2] && status.requested === 'gpu') appendTrace(`GPU unavailable: ${status.reason} — using CPU`);
  rendererShown = key;
  const requested = deviceState.settings?.renderer ?? 'gpu';
  if (!status) { note.textContent = requested === 'gpu' ? 'GPU selected: it starts when an app draws its first frame' : 'In use: CPU'; note.dataset.state = ''; note.title = note.textContent; return; }   // no app drawing yet: say what was chosen, not "CPU"
  if (status.active === 'gpu') { note.textContent = `In use: GPU (${status.api ?? 'WebGL'}${status.gpuRenderer ? ` · ${status.gpuRenderer}` : ''})`; note.dataset.state = 'gpu'; }
  else if (status.requested === 'gpu' || (requested === 'gpu' && status.reason)) { note.textContent = `GPU unavailable: ${status.reason ?? 'unknown reason'} — using CPU`; note.dataset.state = 'fallback'; }
  else { note.textContent = 'In use: CPU'; note.dataset.state = ''; }
  note.title = note.textContent;
}
// "With microG" is read by `load` (the Worker installs the microG packages then): the hint shows while the open APK runs with the other choice.
/** The identity the page describes (src/device-identity.js): that of the running app (its ABI option and the custom identity it was opened with), else what the panel holds. */
function identitySource(settings = deviceState.settings) {
  const custom = state.runCustomIdentity !== undefined ? state.runCustomIdentity : customIdentityForLoad(settings);
  return { arm64: state.runArm64 ?? settings?.arm64Native === true, customIdentity: customIdentityFor(custom) };
}
/** The Device panel's identity line: the lab's identity, the same for every app, or the custom one the user typed (marked so); the ABIs follow the ARM64 option. */
function updateIdentityNote(settings = deviceState.settings) { try { relayAdb.recheck().catch(() => {}); showRelayAdbState(); } catch { /* the adb channel is not created yet */ } const note = $('dev-identity'); if (!note) return; const source = identitySource(settings); note.textContent = `Identity${source.customIdentity ? '' : ' (fixed, the same for every app)'}: ${identityText(source, { customLabel: 'custom identity, typed by you' })}. System packages are signed with the lab's own platform key.`; note.dataset.state = source.customIdentity ? 'custom' : ''; }
// "Custom device identity" (src/custom-identity-panel.js) is read by `load`: the hint shows while the open APK runs with another identity than the one the panel would apply.
function customIdentityPanel() { return (customIdentityPanel.instance ??= createCustomIdentityPanel({ byId: id => $(id) })); }   // made on first use: the Device panel is written before this line runs
function updateCustomIdentityHint(settings = deviceState.settings) { const hint = $('dev-id-hint'); if (hint) hint.hidden = !(apkVM.worker && state.runCustomIdentity !== undefined && JSON.stringify(state.runCustomIdentity) !== JSON.stringify(customIdentityForLoad(settings))); }
function updateMicrogHint(settings = deviceState.settings) { const badge = $('dev-microg-summary'); if (badge) badge.textContent = settings?.microg === true ? 'with microG' : 'no microG';   // the option's state shows on the section's row, open or closed
  const hint = $('dev-microg-hint'); if (hint) hint.hidden = !(apkVM.worker && state.loadedMicrog !== undefined && state.loadedMicrog !== (settings?.microg === true)); microgSettings.refresh(); }
// The hint shows while a loaded APK was opened with another budget than the one selected now (the budget is read by `load`, never applied live).
function updateVmMemoryHint() { const hint = $('vm-memory-hint'); if (hint) hint.hidden = !(apkVM.worker && state.loadedMemoryMiB !== undefined && state.loadedMemoryMiB !== deviceState.settings.memoryMiB); const core = $('vm-core-hint'); if (core) core.hidden = !(apkVM.worker && state.loadedCoreMemory && !sameCoreMemory(state.loadedCoreMemory, deviceState.settings.coreMemory)); const engine = $('vm-engine-hint'); if (engine) engine.hidden = !(apkVM.worker && state.loadedEngine && state.loadedEngine !== engineForLoad()); const rt = $('vm-real-threads-hint'); if (rt) rt.hidden = !(apkVM.worker && state.loadedRealThreads !== undefined && state.loadedRealThreads !== realThreadsForLoad()); }
/* "Headless rendering (on demand)": off by default. `?headless=1|0` in the address wins over the stored choice and locks the switch. */
const URL_HEADLESS = ['1', 'true', 'on'].includes(params.get('headless')) ? true : ['0', 'false', 'off'].includes(params.get('headless')) ? false : null;
function headlessForLoad(settings = deviceState.settings) { return URL_HEADLESS !== null ? URL_HEADLESS : settings?.headlessRender === true; }
/* "Real multithreading (SharedArrayBuffer + COOP)": off by default. `?realThreads=1|0` in the address wins over the stored choice and locks the switch. */
const URL_REAL_THREADS = ['1', 'true', 'on'].includes(params.get('realThreads')) ? true : ['0', 'false', 'off'].includes(params.get('realThreads')) ? false : null;
function realThreadsForLoad(settings = deviceState.settings) { return URL_REAL_THREADS !== null ? URL_REAL_THREADS : settings?.realThreads === true; }
let coopNoteOverride = null;
function showRealThreadsStatus(settings = deviceState.settings) {
  const note = $('vm-real-threads-status'); if (!note) return;
  const enabled = realThreadsForLoad(settings), isolated = isCrossOriginIsolated(), urlPrefix = URL_REAL_THREADS !== null ? `Set by the page address (?realThreads=${URL_REAL_THREADS ? '1' : '0'}). ` : '';
  if (coopNoteOverride) { note.textContent = urlPrefix + coopNoteOverride; note.dataset.state = 'fallback'; return; }
  if (!enabled) {
    note.textContent = `${urlPrefix}Off (default): green threads in one Worker${isolated ? ' (this page already has COOP/COEP headers from its server)' : ' (no COOP/SharedArrayBuffer required)'}.`;
    note.dataset.state = ''; return;
  }
  if (engineForLoad() === 'js') {
    note.textContent = `${urlPrefix}Selected, but inactive with the JavaScript VM — switch VM engine to WebAssembly core.`;
    note.dataset.state = 'fallback'; return;
  }
  if (state.realThreadsStatus?.active) {
    note.textContent = `${urlPrefix}In use: ${state.realThreadsStatus.workers} parallel Worker(s) + main Worker (${state.realThreadsStatus.cpuCount} CPUs, SharedArrayBuffer + COOP).`;
    note.dataset.state = 'gpu'; return;
  }
  if (state.realThreadsStatus && !state.realThreadsStatus.active) {
    note.textContent = `${urlPrefix}Unavailable: ${state.realThreadsStatus.reason ?? 'unknown reason'} — using green threads in one Worker.`;
    note.dataset.state = 'fallback'; return;
  }
  if (isolated) {
    note.textContent = `${urlPrefix}Ready: cross-origin isolated (COOP/COEP + SharedArrayBuffer active). Parallel Workers start when an APK is opened.`;
    note.dataset.state = 'gpu'; return;
  }
  const support = coopSupport();
  note.textContent = support.canEnable
    ? `${urlPrefix}Not yet isolated: activating the COOP/COEP Service Worker to enable SharedArrayBuffer…`
    : `${urlPrefix}Unavailable: ${support.reason} — using green threads in one Worker.`;
  note.dataset.state = 'fallback';
}
async function syncCoopForRealThreads(enabled) {
  coopNoteOverride = null;
  if (enabled) {
    if (isCrossOriginIsolated()) { clearCoopReloadGuard(); showRealThreadsStatus(); return; }
    coopNoteOverride = 'Enabling COOP/COEP cross-origin isolation via Service Worker and reloading…';
    showRealThreadsStatus();
    const res = await ensureCoopIsolation();
    if (res.status === 'isolated') { coopNoteOverride = null; showRealThreadsStatus(); }
    else if (res.status === 'reloading') { /* page is reloading into isolated mode */ }
    else { coopNoteOverride = `Unavailable: ${res.reason} — using green threads in one Worker.`; showRealThreadsStatus(); appendTrace(`Real multithreading: ${res.reason}`); }
  } else {
    const res = await disableCoopIsolation();
    if (res.status !== 'reloading') showRealThreadsStatus();
  }
}
/* "VM engine": the WebAssembly core (default) or the JavaScript VM, read by `load`. `?engine=js|wasm` in the address wins over the stored choice and locks the select. */
const URL_ENGINE = ['js', 'wasm'].includes(params.get('engine')) ? params.get('engine') : null;
function engineForLoad() { return URL_ENGINE ?? deviceState.settings?.engine ?? DEFAULT_ENGINE; }
function showEngine(settings) {
  const select = $('vm-engine'), note = $('vm-engine-note'); if (!select) return;
  select.value = URL_ENGINE ?? settings.engine ?? DEFAULT_ENGINE; select.disabled = !!URL_ENGINE;
  if (note) note.textContent = URL_ENGINE ? `Set by the page address (?engine=${URL_ENGINE}); remove the parameter to choose here.` : select.value === 'js' ? 'JavaScript VM: the memory is the one in "VM memory"; the Wasm core fields do not apply.' : 'WebAssembly core: the memory is the one in "Wasm core memory"; "VM memory" does not apply.';
}
// "Wasm core memory" (src/core-memory.js): heap, metaspace and live threads of the WebAssembly core, read by the next load. A combination that does not fit the core's
// 2 GiB is shown as an error and not saved (the last valid one stays).
const CORE_FIELDS = [['vm-core-heap', 'heapMiB'], ['vm-core-meta', 'metaMiB'], ['vm-core-threads', 'threads']];
/** The form as typed: the mode and the three sizes (in dynamic mode the heap and thread sizes stay in their fields, unused, for when the mode is switched back). */
const rawCoreMemory = () => ({ mode: $('vm-core-mode')?.value ?? CORE_MEMORY_DEFAULT.mode, ...Object.fromEntries(CORE_FIELDS.map(([id, key]) => [key, $(id)?.value ?? ''])) });
function showCoreMode(mode) { const box = $('vm-core'); if (box) box.dataset.mode = mode; for (const id of ['vm-core-heap', 'vm-core-threads']) { const input = $(id); if (input) input.disabled = mode === 'dynamic'; } }
function writeCoreMemory(memory) { const mode = $('vm-core-mode'); if (mode) mode.value = memory.mode; showCoreMode(memory.mode); for (const [id, key] of CORE_FIELDS) { const input = $(id); if (input && document.activeElement !== input) input.value = String(memory[key]); } showCoreMemoryTotal(memory); }
function showCoreMemoryTotal(raw) {
  const note = $('vm-core-total'); if (!note) return null; const checked = checkCoreMemory(raw);
  note.dataset.state = checked.error ? 'error' : ''; note.textContent = checked.error ? `Does not fit: ${checked.error}. The last valid value is kept.` : checked.value.mode === 'dynamic' ? `Heap and threads share ${checked.areaMiB} MiB on demand (the heap starts at 64 MiB)${sameCoreMemory(checked.value, CORE_MEMORY_DEFAULT) ? ' (default)' : ''}.` : `Fixed total: ${checked.totalMiB} of 2048 MiB.`;
  return checked;
}
/** What the running core uses of each region (from the frame's vmHealth), under the fields; hidden on the JavaScript VM. */
let coreUsageShown = '';
function showCoreUsage(health) {
  const note = $('vm-core-usage'); if (!note) return; const core = health?.core ?? null, mib = bytes => Math.round(bytes / 1048576);
  const live = core?.liveBytes != null ? ` (${mib(core.liveBytes)} MiB live at the last collection)` : '';
  const text = !core ? '' : core.dynamic ? `In use now: metaspace ${mib(core.metaBytes)} of ${mib(core.metaCapacity)} MiB · ${core.threads} threads · heap of ${mib(core.heapBytes)} MiB${live} · heap and threads take ${mib(core.areaBytes)} of ${mib(core.areaLimit)} MiB.`
    : `In use now: metaspace ${mib(core.metaBytes)} of ${mib(core.metaCapacity)} MiB · ${core.threads} of ${core.threadCapacity} threads · heap of ${mib(core.heapBytes)} MiB${live}.`;
  if (text === coreUsageShown) return; coreUsageShown = text; note.hidden = !text; note.textContent = text;
}
function readCoreMemory() {
  const raw = rawCoreMemory(), checked = showCoreMemoryTotal(raw);
  return !checked || checked.error ? deviceState.settings.coreMemory : checked.value;
}
let deviceApplying = Promise.resolve();
function applyDeviceSettings(settings, session = activeSession) {
  if (!session) return deviceApplying;
  const s = session.state, ds = session.deviceState, active = session === activeSession;
  const rendererChanged = (ds.settings?.renderer ?? 'cpu') !== (settings.renderer ?? 'cpu');
  const headlessChanged = (ds.settings?.headlessRender === true) !== (settings.headlessRender === true);
  const timeChanged = (ds.settings?.eventSeconds ?? 0) !== (settings.eventSeconds ?? 0);
  const rasterChanged = JSON.stringify(ds.settings?.raster ?? null) !== JSON.stringify(settings.raster ?? null);
  const adsChanged = JSON.stringify(ds.settings?.ads ?? null) !== JSON.stringify(settings.ads ?? null);
  const vmDeviceChanged = !ds.settings || JSON.stringify(vmDeviceModel(ds.settings)) !== JSON.stringify(vmDeviceModel(settings));
  ds.settings = settings;
  fleetStore.saveSettings(session.profileId, settings);
  if (adsChanged && session.vm.worker) {
    session.vm.setAdsConfig(settings.ads).then(st => { s.adsState = st; if (session === activeSession) adsPanel.updateState(st); }, () => {});
  }
  if (active && adsChanged) adsPanel.render();
  if (rasterChanged && session.vm.worker && params.get('raster') !== 'full') session.vm.setRasterSettings({ scale: settings.raster.motionScale, navigation: settings.raster.navigation, settled: settings.raster.stillScale }).catch(() => {});
  if (rendererChanged) {
    if (session.vm.worker) session.vm.setRenderer(settings.renderer).then(st => { s.rendererStatus = st; if (session === activeSession) showRendererStatus(st); }, error => { const st = { requested: settings.renderer, active: 'cpu', reason: String(error?.message ?? error) }; s.rendererStatus = st; if (session === activeSession) showRendererStatus(st); });
    else { s.rendererStatus = null; if (active) showRendererStatus(null); }
  }
  if (headlessChanged && session.vm.worker && URL_HEADLESS === null) {
    session.vm.setHeadless(settings.headlessRender === true).catch(() => {});
    appendTraceFor(session, `Headless rendering (on-demand) ${settings.headlessRender === true ? 'enabled' : 'disabled'}`);
  }
  if (timeChanged && session.vm.worker) session.vm.setTimeLimits(settings.eventSeconds).catch(() => {});
  if (active) { updateVmMemoryHint(); writeDevicePanel(settings); updateSystemBarIcons(); }
  else { session.deviceView?.updateSystemBarIcons?.(); }
  redrawLayoutBoundsFor(session); syncFrameGraphFor(session);
  fleetUI?.syncSlotBar?.(session);
  const note = $('device-status');
  if (!s.runtime || !s.apkRunning) { if (active && note) note.textContent = 'No app is running: the settings apply from the next launch.'; return deviceApplying; }
  if (!vmDeviceChanged) return deviceApplying;
  deviceApplying = deviceApplying.then(async () => {
    for (let attempt = 0; attempt < 100 && session.vm.pending; attempt++) await new Promise(resolve => setTimeout(resolve, 50));
    const latest = ds.settings;
    try {
      const { outcome, snapshot } = await session.vm.setDevice(vmDevice(latest));
      { const proxy = proxyInUse(latest); if (proxy.url !== (s.runProxy?.url ?? '')) { s.runProxy = proxy; appendTraceFor(session, `${describeProxyForTrace(proxy)}; applied live`); if (session === activeSession) showProxyState(); } }
      if (snapshot) renderSessionSnapshot(session, snapshot);
      if (session === activeSession && note) note.textContent = outcome?.changed ? `Applied live: ${outcome.relaunched ? `${outcome.relaunched} Activity(ies) recreated with saved state` : ''}${outcome.relaunched && outcome.delivered ? ' · ' : ''}${outcome.delivered ? `${outcome.delivered} onConfigurationChanged` : ''}${!outcome.relaunched && !outcome.delivered ? 'no Configuration change (status bar, network/battery/time zone)' : ''}.` : 'No change for the app.';
    } catch (error) {
      if (session === activeSession && note) note.textContent = 'The app did not accept the change: ' + (error?.message || error);
      reportAPKErrorFor(session, error, 'Device configuration change interrupted');
    }
  });
  return deviceApplying;
}
function initDevicePanel() {
  fillSelect($('dev-screen'), DEVICE_SCREENS); fillSelect($('dev-locale'), DEVICE_LANGUAGES); if ($('dev-region')) fillSelect($('dev-region'), DEVICE_REGIONS); fillSelect($('dev-tz'), DEVICE_ZONES); initVmMemory(); initVmEventTime(); writeDevicePanel(deviceState.settings); syncFrameGraph();
  for (const id of ['dev-screen', 'dev-custom-w', 'dev-custom-h', 'dev-custom-unit', 'dev-orientation', 'dev-font', 'dev-locale', 'dev-region', 'dev-dark', 'dev-animator', 'dev-hour24', 'dev-tz', 'dev-battery', 'dev-charging', 'dev-network', 'dev-net-condition', 'dev-net-latency', 'dev-net-bandwidth', 'dev-net-loss', 'dev-nav', 'dev-hosts-all', 'dev-client-cert-auto', 'dev-layout-bounds', 'dev-frame-graph', 'dev-arm64', 'dev-arm64-translate', 'dev-gles-cpu', 'vm-hardware-window', 'vm-scheduling-25', 'vm-prepare-last-run', 'dev-microg', 'dev-hosts', 'dev-proxy', 'dev-relay-channel', 'dev-client-cert', 'vm-memory', 'vm-event-time', 'vm-raster-scale', 'vm-raster-still', 'vm-raster-navigation', 'vm-renderer', 'vm-headless-render', 'vm-engine', 'vm-load-image', 'vm-real-threads']) $(id)?.addEventListener('input', () => { if (id === 'dev-proxy') { showProxyState(); proxyTyping = true; } if (id === 'dev-client-cert' || id === 'dev-client-cert-auto') showClientCertState(); if (id === 'dev-relay-channel') showRelayChannelState(); try { applyDeviceSettings(readDevicePanel()); } finally { proxyTyping = false; } if (id === 'vm-real-threads') syncCoopForRealThreads(realThreadsForLoad()); if (id === 'vm-engine') showRealThreadsStatus(); });
  if (isCrossOriginIsolated()) clearCoopReloadGuard();
  if (realThreadsForLoad() && !isCrossOriginIsolated()) syncCoopForRealThreads(true);
  for (const [id] of CORE_FIELDS) { $(id)?.addEventListener('change', () => { if (showCoreMemoryTotal(rawCoreMemory())?.error) return; applyDeviceSettings(readDevicePanel()); }); /* a combination that does not fit stays on screen with its reason, and is not applied */ $(id)?.addEventListener('input', () => { showCoreMemoryTotal(rawCoreMemory()); }); }
  $('vm-core-mode')?.addEventListener('change', () => { showCoreMode($('vm-core-mode').value); if (showCoreMemoryTotal(rawCoreMemory())?.error) return; applyDeviceSettings(readDevicePanel()); });   // switching to "Fixed" with sizes that do not fit shows why and keeps the mode that was running
  $('vm-core-reset')?.addEventListener('click', () => { $('vm-core-mode').value = CORE_MEMORY_DEFAULT.mode; for (const [id, key] of CORE_FIELDS) $(id).value = String(CORE_MEMORY_DEFAULT[key]); applyDeviceSettings(readDevicePanel()); });
  document.querySelector('#trace .trace-actions')?.addEventListener('click', event => event.preventDefault());   // buttons in the <summary> must not toggle the panel
  $('trace')?.addEventListener('toggle', () => { if ($('trace').open) flushTraceFor(activeSession); });
  // "Custom device identity": every keystroke shows the field's error at once and stores the block as typed (a load applies it only when valid); "Reset to the lab's identity"
  // turns it off and empties every field
  customIdentityPanel().init();
  for (const id of ['dev-id-on', 'dev-id-manufacturer', 'dev-id-brand', 'dev-id-model', 'dev-id-device', 'dev-id-name', 'dev-id-board', 'dev-id-hardware']) $(id)?.addEventListener('input', () => applyDeviceSettings(readDevicePanel()));
  $('dev-id-reset')?.addEventListener('click', () => { for (const input of document.querySelectorAll('#dev-id input[type=text]')) input.value = ''; applyDeviceSettings({ ...deviceState.settings, customIdentity: sanitizeCustomIdentity(null) }); });
  $('device-reset').addEventListener('click', () => { const wasReal = deviceState.settings?.realThreads === true; applyDeviceSettings(defaultDeviceSettings()); if (wasReal) syncCoopForRealThreads(false); hostMapPanel.refresh(); permissionsPanel.refreshLocation(); adsPanel.render(); if (apkVM.worker) apkVM.setPermissions({ location: deviceState.settings.location }).catch(() => {}); });
}
// ---- "Open": a deep link / Intent resolved against the manifest's intent filters (src/deep-link-host.js) ----
async function runAPKFor(session = activeSession) {
  if (!session) return;
  const s = session.state, active = session === activeSession;
  if (!(s.runtime || (s.needsRestart && s.currentSource)) || s.busy || s.runStarting) return;
  if (s.inventory?.unsupportedFeatures?.length) { endOpeningFor(session, s.opening); if (active) switchMode('apk'); showDeviceHomeFor(session, 'installed'); showErrorFor(session, new Error(`This APK cannot be run yet: ${s.inventory.unsupportedFeatures.join('; ')}`), 'File limit'); return; }
  const starts = !s.opening;
  if (starts) beginOpeningFor(session).stage = s.launchAttempted || s.needsRestart ? 'read' : 'open';
  const openSess = s.opening;
  s.runStarting = true;
  if (starts && session.taskSwitcher && session.deviceView && !s.apkRunning) { showDeviceFrameFor(session); session.taskSwitcher.launching(); }
  showBootFor(session, OPENING_MESSAGE[openSess.stage]); if (starts && active && s.mode === 'apk') setStatus(OPENING_MESSAGE[openSess.stage]);
  try { await runAPKOnceFor(session); } finally { s.runStarting = false; endOpeningFor(session, openSess); }
}
function runAPK() { return runAPKFor(activeSession); }
async function syncRunProxyFor(session) {
  await refreshRelay();
  const s = session.state, ds = session.deviceState, proxy = proxyInUse(ds.settings);
  if (!s.runtime || proxy.url === (s.runProxy?.url ?? '')) return;
  try { await s.runtime.setDevice(vmDevice(ds.settings)); s.runProxy = proxy; appendTraceFor(session, `${describeProxyForTrace(proxy)}; set before the launch`); if (session === activeSession) showProxyState(); }
  catch (error) { appendTraceFor(session, `Network proxy: not changed before the launch (${error?.message ?? error})`); }
}
async function runAPKOnceFor(session, retried = false) {
  const s = session.state, active = session === activeSession;
  await session.deviceView.flushPendingInputs();
  if (s.launchAttempted || s.needsRestart) {
    const source = s.currentSource;
    if (!source) return;
    await importSourceFor(session, source);
    if (!s.runtime || s.busy) return;
  }
  await session.taskSwitcher?.infoSettled?.();
  await syncRunProxyFor(session);
  if (active) { switchMode('apk'); hideError(); }
  s.lastAPKError = null; s.stickyError = false; s.launchAttempted = true;
  if (!s.bootVisible) showBootFor(session, OPENING_MESSAGE.open);
  const token = beginOperationFor(session, OPENING_MESSAGE.open); openingStageFor(session, 'open');
  s.runStartedAt = Date.now(); const launchStarted = performance.now();
  try {
    const snapshot = await s.runtime.launch(activityToLaunch(s.inventory), { onProgress: progress => onWorkerProgressFor(session, progress) });
    if (token === s.operation) {
      renderSessionSnapshot(session, snapshot);
      if (session === activeSession && $('cp-sec-data')?.open) setTimeout(() => appDataPanel.refresh(), 0);
      if (s.loadTimes) {
        s.loadTimes.launchMs = Math.round(performance.now() - launchStarted);
        s.loadTimes.totalMs = s.opening ? Math.round(performance.now() - s.opening.startedAt) : undefined;
        if (session === activeSession) showLoadTimes();
        appendTraceFor(session, `Activity opened in ${s.loadTimes.launchMs} ms`);
      }
    }
  } catch (error) {
    if (token === s.operation && !retried && error?.name === 'ProtocolError' && /processando|processing/i.test(error.message ?? '')) { finishOperationFor(session, token); s.needsRestart = true; return runAPKOnceFor(session, true); }
    if (token === s.operation) reportAPKErrorFor(session, error);
  } finally { finishOperationFor(session, token); }
}
async function reloadActivityFor(session = activeSession, mode = 'recreate') {
  const s = session.state;
  if (!s.runtime || s.busy || !s.apkRunning) return;
  await session.deviceView.flushPendingInputs(); if (session === activeSession) hideError(); s.stickyError = false;
  const token = beginOperationFor(session, mode === 'reopen' ? 'Reopening the Activity…' : 'Recreating the Activity…');
  try { const snapshot = await s.runtime.reloadActivity({ mode, onProgress: progress => onWorkerProgressFor(session, progress) }); if (token === s.operation) renderSessionSnapshot(session, snapshot); }
  catch (error) { if (token === s.operation) reportAPKErrorFor(session, error, 'Could not reload the Activity'); }
  finally { finishOperationFor(session, token); }
}
function reloadActivity(mode = 'recreate') { return reloadActivityFor(activeSession, mode); }
async function backAPKFor(session = activeSession) {
  const s = session.state;
  if (!s.runtime || s.busy || !s.canGoBack) return;
  await session.deviceView.flushPendingInputs(); if (session === activeSession) hideError(); s.stickyError = false;
  const token = beginOperationFor(session, 'Returning to the previous Activity…');
  try { const snapshot = await s.runtime.back({ onProgress: progress => onWorkerProgressFor(session, progress) }); if (token === s.operation) renderSessionSnapshot(session, snapshot); }
  catch (error) { if (token === s.operation) reportAPKErrorFor(session, error, 'Could not go back'); }
  finally { finishOperationFor(session, token); }
}
function backAPK() { return backAPKFor(activeSession); }
async function clickViewFor(session, id) {
  const s = session.state;
  if (!s.runtime) return;
  s.pendingClicks = (s.pendingClicks ?? 0) + 1;
  try {
    for (let waited = 0; s.busy && waited < 15000; waited += 10) { await new Promise(resolve => setTimeout(resolve, 10)); if (!s.runtime) return; }
    if (s.busy) return;
    await session.deviceView.flushPendingInputs();
    if (s.busy) { for (let waited = 0; s.busy && waited < 15000; waited += 10) await new Promise(resolve => setTimeout(resolve, 10)); if (s.busy || !s.runtime) return; }
  } finally { s.pendingClicks--; }
  const token = beginOperationFor(session, 'Running DEX callback…');
  try { const snapshot = await s.runtime.click(id, { onProgress: progress => onWorkerProgressFor(session, progress) }); if (token === s.operation) renderSessionSnapshot(session, snapshot); }
  catch (error) { if (token === s.operation) reportAPKErrorFor(session, error, 'Callback interrupted'); }
  finally { finishOperationFor(session, token); }
}
function clickView(id) { return clickViewFor(activeSession, id); }
async function runDemo() {
  if (state.noBundledApks) return;   // the published site carries no APKs: the demo is a local/test-build feature
  await importSource({ name: 'kotlin-counter.apk', url: new URL('./fixtures/kotlin-counter.apk', import.meta.url).href }, true);
}
async function inspectCatalogAPK(entry) {
  await importSource({ name: entry.file, url: new URL(`./fixtures/${encodeURIComponent(entry.file)}`, import.meta.url).href }, true);   // like a file: installed and opened (the inspection stays in the Package panel)
}
async function loadScenarioCatalog() {
  const list = $('scenario-list');
  try {
    const response = await fetch(new URL('./fixtures/catalog.json', import.meta.url), { cache: 'no-store' });
    // A build without bundled APKs (the public site: scripts/publish-site.mjs leaves them out) has no catalog: the page is only for the user's own APKs, so the library and the demo go away.
    if (response.status === 404) { state.noBundledApks = true; return; }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const catalog = await response.json();
    if (!Array.isArray(catalog.scenarios)) throw new Error('Invalid catalog format');
    // The page starts without the library and the demo (hidden in index.html) and shows them once there is a catalog, so a page without APKs never draws them.
    $('scenario-catalog').hidden = false; document.querySelector('.demo-row')?.removeAttribute('hidden'); state.bundledApks = true; if (!state.currentSource) $('empty-preview').querySelector('p').innerHTML = emptyPreviewHint();
    if ($('catalog-count')) $('catalog-count').textContent = String(catalog.scenarios.length);
    const cards = catalog.scenarios.map((entry) => {
      // The catalog names packaged fixtures; it never supplies runtime data or behavior.
      if (!/^[a-z0-9-]+\.apk$/i.test(entry.file)) throw new Error('Invalid APK name in the catalog');
      const available = entry.available !== false;
      const card = document.createElement('article'); card.className = 'scenario-card';
      const top = document.createElement('div'); top.className = 'scenario-card-top';
      const icon = document.createElement('span'); icon.className = 'scenario-file-icon'; icon.textContent = 'APK';
      const badge = document.createElement('span'); badge.className = `scenario-badge${entry.executionValidated ? ' supported' : ''}`;
      badge.textContent = available ? entry.executionValidated ? 'Validated' : 'Experimental' : 'Building';
      top.append(icon, badge);
      const title = document.createElement('h3'); title.textContent = entry.title;
      const description = document.createElement('p'); description.textContent = entry.description;
      const tags = document.createElement('div'); tags.className = 'scenario-tags';
      (entry.tags || []).forEach((text) => { const tag = document.createElement('span'); tag.textContent = text; tags.append(tag); });
      const file = document.createElement('div'); file.className = 'scenario-filename'; file.textContent = entry.file; if (entry.sizeBytes) { const size = document.createElement('span'); size.className = 'scenario-size'; size.textContent = formatSize(entry.sizeBytes); file.append(' ', size); }
      const actions = document.createElement('div'); actions.className = 'scenario-actions';
      const inspect = document.createElement('button'); inspect.type = 'button'; inspect.textContent = 'Open'; inspect.setAttribute('aria-label', `Open ${entry.title}`);
      inspect.dataset.inspectApk = entry.id; inspect.dataset.available = String(available); inspect.disabled = state.busy || !available;
      inspect.addEventListener('click', () => { if (toolDock.active === 'examples') toolDock.close(); inspectCatalogAPK(entry); });   // the list is a dock tab: it gets out of the way of the device
      const download = document.createElement('a'); download.textContent = 'Download';
      if (available) { download.href = new URL(`./fixtures/${encodeURIComponent(entry.file)}`, import.meta.url).href; download.download = entry.file; }
      else { download.setAttribute('aria-disabled', 'true'); download.title = 'This APK is still being built'; }
      actions.append(inspect, download); card.append(top, title, description, tags, file, actions); return card;
    });
    list.replaceChildren(...cards);
  } catch (error) {
    $('scenario-catalog').hidden = false;
    const message = document.createElement('p'); message.className = 'catalog-loading'; message.textContent = `Catalog unavailable: ${error.message}. Try reloading the page.`; list.replaceChildren(message);
  }
}
// The lab has a single mode (APK); switchMode('apk') resets the preview chrome to the APK's current state.
function switchMode() {
  state.mode = 'apk';
  const devEl = activeDom('android-device');
  if (!state.apkRunning) showDeviceHome(); else if (devEl) { devEl.hidden = false; devEl.inert = false; $('empty-preview').hidden = true; }
  hideError();
  $('execution-engine').textContent = '411 × 840 dp · DENSITY 1';
  $('preview-name').textContent = (state.apkRunning ? state.lastSnapshot?.activityName?.split('.').pop() : null) || state.inventory?.packageName || state.currentSource?.name || 'App preview';
  const running = state.apkRunning;
  $('runtime-badge').className = `runtime-badge${running ? ' running' : ''}`;
  $('runtime-badge').innerHTML = `<span></span> ${running ? 'RUNNING' : state.inventory?.unsupportedFeatures?.length ? 'BLOCKED' : state.runtime ? 'INSPECTED' : 'INACTIVE'}`;
  if (state.lastAPKError) { showError(state.lastAPKError.error, state.lastAPKError.title); return; }
  setStatus(running ? 'Activity running · interact with the UI' : state.inventory?.unsupportedFeatures?.length ? 'APK identified · run blocked by unsupported features' : state.runtime ? 'Inspected · run attempt available' : 'Waiting for an app', running ? 'ok' : state.inventory?.unsupportedFeatures?.length ? 'error' : '');
}
$('apk-file').addEventListener('change', (event) => { chooseFile(event.target.files?.[0]); event.target.value = ''; });
$('apk-file').addEventListener('cancel', () => { state.pendingReplaceShelfId = null; });   // the picker of "Choose the APK again" closed without a file
$('error-reimport')?.addEventListener('click', () => reimportSavedApp());
$('drop-zone').addEventListener('dragover', (event) => { event.preventDefault(); $('drop-zone').classList.add('dragging'); });
$('drop-zone').addEventListener('dragleave', () => $('drop-zone').classList.remove('dragging'));
// The file handle of a dropped file (Chrome: DataTransferItem.getAsFileSystemHandle) must be asked for during the drop event itself; the saved app keeps it (src/apk-shelf.js).
const droppedHandle = event => { try { return [...(event.dataTransfer?.items ?? [])].find(item => item.kind === 'file')?.getAsFileSystemHandle?.() ?? null; } catch { return null; } };
$('drop-zone').addEventListener('drop', (event) => { event.preventDefault(); $('drop-zone').classList.remove('dragging'); state.pendingReplaceShelfId = null; chooseFile(event.dataTransfer.files?.[0], droppedHandle(event)); });
// Choosing the file: the browser's file picker with a handle where there is one (showOpenFilePicker), the plain file input otherwise.
$('drop-zone').addEventListener('click', async event => {
  state.pendingReplaceShelfId = null;   // a new APK, not "Choose the APK again"
  if (!handlePickerUsable()) return;   // the label opens the plain input
  event.preventDefault();
  const picked = await pickApkWithHandle();
  if (picked === 'cancelled') return;
  if (picked && await openPickedApk(picked)) return;
  $('apk-file').click();   // the handle picker refused to open (embedded browsers): the plain input, once
});
// The device takes an APK too: dropped on the stage it is installed like one dropped on the panel.
{ const stage = $('preview-stage'), hasFiles = event => [...(event.dataTransfer?.types ?? [])].includes('Files');
  stage.addEventListener('dragover', event => { if (!hasFiles(event)) return; event.preventDefault(); stage.classList.add('apk-dragging'); });
  stage.addEventListener('dragleave', event => { if (!stage.contains(event.relatedTarget)) stage.classList.remove('apk-dragging'); });
  stage.addEventListener('drop', event => {
    if (!hasFiles(event)) return; event.preventDefault(); stage.classList.remove('apk-dragging');
    const slotId = event.target?.closest?.('.device-slot[data-instance-id]')?.dataset?.instanceId;
    if (slotId) focusSession(slotId);
    state.pendingReplaceShelfId = null; chooseFile(event.dataTransfer.files?.[0], droppedHandle(event));
  }); }
showDeviceHome(state.homeMode ?? 'idle');   // by default the stage shows the Android device on its launcher
refreshShelf();   // the apps saved by earlier visits, on that launcher
$('error-close').addEventListener('click', dismissError);
$('home-button')?.addEventListener('click', () => { goHome(); });
syncHomeButton();
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('error-panel').hidden && !event.target?.closest?.('input,textarea,select,[contenteditable]')) { event.preventDefault(); dismissError(); } });
// Alt+H goes home (matching iOS Browser Lab), outside text fields and modals.
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || modalHost.count) return;
  const typing = !!event.target?.closest?.('input,textarea,select,[contenteditable]');
  if (typing) return;
  if (event.altKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyH') {
    if (!canGoHome(activeSession)) return;
    event.preventDefault();
    goHome();
  }
});
// Back from the keyboard (the toolbar has no Back button: the device's navigation bar and gesture are the way back): Esc while the focus is on the device screen, or Alt+←
// anywhere outside a text field, does what the navigation bar's Back does (src/task-switcher.js navigate). A key the app or a window of the page already took is left alone.
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || modalHost.count || !$('error-panel').hidden) return;
  const onScreen = !!event.target?.closest?.('#android-screen, [data-dev-id="android-screen"]'), typing = !!event.target?.closest?.('input,textarea,select,[contenteditable]');
  const wanted = (event.key === 'Escape' && onScreen && !typing) || (event.key === 'ArrowLeft' && event.altKey && !event.ctrlKey && !event.metaKey && !typing);
  if (!wanted || !state.runtime) return;
  event.preventDefault(); taskSwitcher?.navigate?.('back');
});
$('recreate-activity')?.addEventListener('click', () => reloadActivity('recreate'));   // the toolbar no longer has this button; lab.reloadActivity still recreates
/** "Reopen" in the toolbar: the app starts from zero, as after killing its process. The running VM's Worker is terminated (nothing it held stays in memory), the APK is opened
 *  again in a fresh Worker and the launcher Activity starts; app data on the virtual device is kept or cleared as Controls › Files and data › App data says. lab.reloadActivity / the MCP
 *  `reload` tool keep their in-VM modes (recreate, reopen). */
function reopenApp() {
  if (!state.currentSource || state.busy || state.runStarting) return;
  state.needsRestart = true; appendTrace?.('Reopen: VM terminated, the app opens again from zero in a fresh Worker');
  return runAPK();
}
$('cancel-operation').addEventListener('click', cancelOperation);
$('demo-button').addEventListener('click', runDemo);
window.addEventListener('message', (event) => {
  if (event.origin !== location.origin || !event.data || typeof event.data !== 'object') return;
  if (event.source === window.parent && window.parent !== window) {
    if (event.data.type === 'apk-lab-run-demo') runDemo();
  }
});
// The lab chrome theme is a per-viewer preference; the emulated Android screen keeps the APK's own colors.
document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('apkweb-theme', theme); } catch {}
});
const catalogReady = loadScenarioCatalog();
notifyParent('apk-lab-ready');
if (params.get('demo') === '1') catalogReady.then(() => runDemo());   // after the catalog check: a site without APKs has no demo
initDevicePanel();
fleetUI = createFleetUI({
  $, doc: document, fleetStore, screenPresets: DEVICE_SCREENS, modalHost,
  getSessions: () => sessions,
  getActive: () => activeSession,
  getStageMode: () => stageMode,
  setStageMode,
  onFocus: focusSession,
  onSpawn: spawnDevice,
  onClose: closeSession,
});
window.apkLabFleet = { getSessions: () => sessions, getActive: () => activeSession, focus: focusSession, spawn: spawnDevice, close: closeSession, setStageMode, store: fleetStore };
fleetUI.render();
initCollapsibleSections($('control-panel')); initHelpTips($('control-panel'), { modalHost }); initControlPanelUI($('control-panel'));   // all sections collapsed; the "Find a control" box and each section's one-line summary (src/control-panel-ui.js); one "?" per section opens its explanations in a dialog (src/help-tips.js)
