// Sidebar Devices tab, stage layout switchers, and per-device slot headers.
import { COMPACT_CORE_MEMORY, DEFAULT_PROFILE_ID } from './device-fleet.js?v=79929fc23eae';
import { CORE_MEMORY_DEFAULT } from './core-memory.js?v=79929fc23eae';
import { resolveDevice } from './device-settings.js?v=79929fc23eae';
import { workerMemoryParts } from './worker-memory.js?v=79929fc23eae';

const MIB = 1048576;
const ramText = health => {
  const parts = workerMemoryParts(health);
  if (!parts) return 'idle';
  return `~${Math.round(parts.used / MIB)} MiB`;
};

const statusKind = session => {
  if (session.state?.lastAPKError) return 'error';
  if (session.state?.busy || session.state?.runStarting) return 'busy';
  if (session.state?.apkRunning || session.state?.runtime) return 'running';
  return 'idle';
};

const appSubtitle = session => {
  const s = session.state;
  if (!s) return 'Home';
  if (s.lastSnapshot?.activityName) return s.lastSnapshot.activityName.split('.').pop();
  if (s.inventory?.packageName) return s.inventory.packageName;
  if (s.currentSource?.name) return s.currentSource.name;
  return 'Home';
};

/** Coordinates the Devices tab, Saved Profiles UI, Active Instances UI, and Stage Mode controls. */
export function createFleetUI({
  $,
  doc = globalThis.document,
  fleetStore,
  screenPresets = [],
  modalHost = null,
  getSessions = () => [],
  getActive = () => null,
  getStageMode = () => 'single',
  setStageMode = () => {},
  onFocus = () => {},
  onSpawn = () => {},
  onClose = () => {},
  onTabChange = () => {},
} = {}) {
  const tabControls = $('rail-tab-controls');
  const tabDevices = $('rail-tab-devices');
  const paneControls = $('rail-pane-controls');
  const paneDevices = $('rail-pane-devices');
  if (!tabControls || !tabDevices || !paneControls || !paneDevices || typeof doc?.createElement !== 'function') {
    return { render() {}, switchTab() {}, syncSlotBar() {} };
  }

  let currentTab = 'controls';
  function switchTab(tab) {
    currentTab = tab === 'devices' ? 'devices' : 'controls';
    const isDevices = currentTab === 'devices';
    tabControls.classList.toggle('is-active', !isDevices);
    tabDevices.classList.toggle('is-active', isDevices);
    tabControls.setAttribute('aria-selected', String(!isDevices));
    tabDevices.setAttribute('aria-selected', String(isDevices));
    paneControls.hidden = isDevices;
    paneDevices.hidden = !isDevices;
    if (isDevices) render();
    onTabChange(currentTab);
  }

  tabControls.addEventListener('click', () => switchTab('controls'));
  tabDevices.addEventListener('click', () => switchTab('devices'));
  $('focused-device-manage')?.addEventListener('click', () => switchTab('devices'));
  $('stage-add-device')?.addEventListener('click', () => switchTab('devices'));

  for (const [btn, mode] of [
    [$('stage-view-single'), 'single'],
    [$('stage-view-grid'), 'grid'],
    [$('fleet-view-single'), 'single'],
    [$('fleet-view-grid'), 'grid'],
  ]) {
    btn?.addEventListener('click', () => setStageMode(mode));
  }

  $('stage-focus-select')?.addEventListener('change', event => {
    const id = event.target.value;
    if (id) onFocus(id);
  });

  // New Device inline form
  const newBtn = $('fleet-new-btn');
  const newForm = $('fleet-new-form');
  const newName = $('fleet-new-name');
  const newScreen = $('fleet-new-screen');
  const newOrientation = $('fleet-new-orientation');
  const newMemory = $('fleet-new-memory');
  const newDark = $('fleet-new-dark');
  const newError = $('fleet-new-error');
  const newSaveOnly = $('fleet-new-save');
  const newCancel = $('fleet-new-cancel');

  if (newScreen && screenPresets.length) {
    newScreen.replaceChildren(...screenPresets.map(([value, label]) => {
      const opt = doc.createElement('option');
      opt.value = value;
      opt.textContent = label;
      return opt;
    }));
  }

  const openNewForm = (open) => {
    if (!newForm) return;
    newForm.hidden = !open;
    if (newError) { newError.hidden = true; newError.textContent = ''; }
    if (open) {
      const count = fleetStore.list().length + 1;
      if (newName) newName.value = `Device ${count}`;
      if (newScreen && screenPresets.length) newScreen.value = screenPresets[0][0];
      if (newOrientation) newOrientation.value = 'portrait';
      if (newMemory) newMemory.value = 'compact';
      if (newDark) newDark.checked = false;
      newName?.focus?.();
      newName?.select?.();
    }
  };

  const submitNewProfile = ({ spawn }) => {
    const name = String(newName?.value ?? '').trim();
    if (!name) {
      if (newError) { newError.textContent = 'Enter a name for the device.'; newError.hidden = false; }
      newName?.focus?.();
      return;
    }
    try {
      const profile = fleetStore.create({
        name,
        screen: newScreen?.value || 'phone',
        orientation: newOrientation?.value === 'landscape' ? 'landscape' : 'portrait',
        darkTheme: !!newDark?.checked,
        coreMemory: newMemory?.value === 'dynamic' ? { ...CORE_MEMORY_DEFAULT } : { ...COMPACT_CORE_MEMORY },
      });
      openNewForm(false);
      render();
      if (spawn) onSpawn(profile.id);
    } catch (error) {
      if (newError) { newError.textContent = error?.message || String(error); newError.hidden = false; }
    }
  };

  newBtn?.addEventListener('click', () => openNewForm(newForm?.hidden !== false));
  newCancel?.addEventListener('click', () => openNewForm(false));
  newForm?.addEventListener('submit', event => { event.preventDefault(); submitNewProfile({ spawn: true }); });
  newSaveOnly?.addEventListener('click', () => submitNewProfile({ spawn: false }));

  async function askRename(profile) {
    if (profile.builtIn) return;
    if (!modalHost?.open) return;
    const next = await new Promise(resolve => {
      const box = doc.createElement('form');
      box.className = 'fleet-new-form';
      box.style.border = '0';
      box.style.padding = '0';
      const label = doc.createElement('label');
      label.className = 'cp-field';
      const span = doc.createElement('span'); span.textContent = 'Device name';
      const input = doc.createElement('input');
      input.type = 'text'; input.maxLength = 48; input.value = profile.name;
      label.append(span, input);
      const actions = doc.createElement('div');
      actions.className = 'fleet-form-actions';
      const ok = doc.createElement('button'); ok.type = 'submit'; ok.className = 'cp-button primary'; ok.textContent = 'Save';
      const cancel = doc.createElement('button'); cancel.type = 'button'; cancel.className = 'cp-button'; cancel.textContent = 'Cancel';
      actions.append(ok, cancel);
      box.append(label, actions);
      let settled = false;
      const done = val => { if (settled) return; settled = true; modal.close(); resolve(val); };
      const modal = modalHost.open({ title: `Rename ${profile.name}`, size: 'small', content: box, onClose: () => { if (!settled) { settled = true; resolve(null); } } });
      box.addEventListener('submit', event => { event.preventDefault(); done(input.value.trim() || null); });
      cancel.addEventListener('click', () => done(null));
      setTimeout(() => { input.focus(); input.select(); }, 0);
    });
    if (!next || next === profile.name) return;
    try {
      fleetStore.rename(profile.id, next);
      render();
    } catch { /* ignore invalid name */ }
  }

  function syncSlotBar(session) {
    const bar = session.slotBar;
    if (!bar) return;
    const sessions = getSessions(), active = getActive(), mode = getStageMode();
    const isFocused = active?.id === session.id;
    const multi = sessions.length > 1;
    session.slotEl?.classList?.toggle('is-focused', isFocused);
    if (session.slotEl) session.slotEl.dataset.multi = multi ? 'true' : 'false';
    const dot = bar.querySelector('.fleet-dot');
    if (dot) dot.className = `fleet-dot ${statusKind(session)}`;
    const title = bar.querySelector('.device-slot-title');
    if (title) title.textContent = session.label;
    const app = bar.querySelector('.device-slot-app');
    if (app) app.textContent = appSubtitle(session);
    const ram = bar.querySelector('.device-slot-ram');
    if (ram) ram.textContent = ramText(session.state?.lastVmHealth);
    const solo = bar.querySelector('.device-slot-btn.solo');
    if (solo) solo.hidden = mode === 'single' && isFocused;
    const close = bar.querySelector('.device-slot-btn.close');
    if (close) close.hidden = sessions.length <= 1;
  }

  const el = (tag, cls, text) => {
    const node = doc.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function render() {
    const sessions = getSessions(), active = getActive(), mode = getStageMode();
    const multi = sessions.length > 1;

    if ($('rail-devices-count')) $('rail-devices-count').textContent = String(sessions.length);
    if ($('fleet-active-count')) $('fleet-active-count').textContent = String(sessions.length);
    if ($('focused-device-banner')) {
      $('focused-device-banner').hidden = !multi;
      if ($('focused-device-label') && active) $('focused-device-label').textContent = `Focused: ${active.label}`;
    }
    if ($('dock-device-badge')) {
      $('dock-device-badge').hidden = !multi;
      if (active) $('dock-device-badge').textContent = `Device: ${active.label}`;
    }

    const stageControls = $('stage-device-controls');
    if (stageControls) stageControls.hidden = !multi;
    const focusSelect = $('stage-focus-select');
    if (focusSelect) {
      focusSelect.replaceChildren(...sessions.map(session => {
        const opt = doc.createElement('option');
        opt.value = session.id;
        opt.textContent = session.label;
        return opt;
      }));
      if (active) focusSelect.value = active.id;
    }

    for (const [btn, target] of [
      [$('stage-view-single'), 'single'],
      [$('stage-view-grid'), 'grid'],
      [$('fleet-view-single'), 'single'],
      [$('fleet-view-grid'), 'grid'],
    ]) {
      btn?.setAttribute('aria-pressed', String(mode === target));
    }
    if ($('fleet-view-grid')) $('fleet-view-grid').disabled = sessions.length < 1;

    for (const session of sessions) syncSlotBar(session);

    const activeList = $('fleet-active-list');
    if (activeList) {
      activeList.replaceChildren(...sessions.map(session => {
        const isFocused = active?.id === session.id;
        const li = el('li', `fleet-item${isFocused ? ' is-focused' : ''}`);
        const top = el('div', 'fleet-item-top');
        top.append(el('span', `fleet-dot ${statusKind(session)}`), el('span', 'fleet-item-name', session.label));
        const pill = el('span', `fleet-item-pill${isFocused ? ' focus-pill' : ''}`, isFocused ? 'Focused' : ramText(session.state?.lastVmHealth));
        top.append(pill);

        const dev = resolveDevice(session.deviceState.settings);
        const meta = el('div', 'fleet-item-meta', `${appSubtitle(session)} · ${dev.widthDp}×${dev.heightDp} · ${session.deviceState.settings.orientation} · ${ramText(session.state?.lastVmHealth)}`);

        const actions = el('div', 'fleet-actions');
        if (!isFocused) {
          const focusBtn = el('button', 'cp-button primary', 'Focus');
          focusBtn.type = 'button';
          focusBtn.addEventListener('click', () => onFocus(session.id));
          actions.append(focusBtn);
        }
        if (multi || mode === 'grid') {
          const soloBtn = el('button', 'cp-button', 'Focus solo');
          soloBtn.type = 'button';
          soloBtn.addEventListener('click', () => { onFocus(session.id); setStageMode('single'); });
          actions.append(soloBtn);
        }
        if (sessions.length > 1 || session.state?.runtime) {
          const closeBtn = el('button', 'cp-button danger', sessions.length > 1 ? 'Close' : 'Stop VM');
          closeBtn.type = 'button';
          closeBtn.addEventListener('click', () => onClose(session.id));
          actions.append(closeBtn);
        }

        li.append(top, meta, actions);
        return li;
      }));
    }

    const savedList = $('fleet-saved-list');
    if (savedList) {
      const profiles = fleetStore.list();
      savedList.replaceChildren(...profiles.map(profile => {
        const running = sessions.filter(s => s.profileId === profile.id);
        const li = el('li', 'fleet-item');
        const top = el('div', 'fleet-item-top');
        top.append(el('span', 'fleet-item-name', profile.name));
        if (profile.builtIn) top.append(el('span', 'fleet-item-pill', 'Default'));
        else if (running.length) top.append(el('span', 'fleet-item-pill', `${running.length} active`));

        const dev = resolveDevice(profile.settings);
        const core = profile.settings.coreMemory;
        const memLabel = profile.settings.engine === 'js'
          ? 'JS VM'
          : core?.mode === 'fixed'
            ? `Fixed ${(core.metaMiB ?? 256) + (core.heapMiB ?? 256)} MiB`
            : 'Dynamic 2 GiB';
        const meta = el('div', 'fleet-item-meta', `${dev.widthDp} × ${dev.heightDp} · ${profile.settings.orientation}${profile.settings.darkTheme ? ' · dark' : ''} · ${memLabel}`);

        const actions = el('div', 'fleet-actions');
        const spawnBtn = el('button', 'cp-button primary', '+ Spawn');
        spawnBtn.type = 'button';
        spawnBtn.addEventListener('click', () => onSpawn(profile.id));
        actions.append(spawnBtn);

        if (running.length) {
          const jumpBtn = el('button', 'cp-button', running.length > 1 ? `Focus (${running.length})` : 'Focus');
          jumpBtn.type = 'button';
          jumpBtn.addEventListener('click', () => { onFocus(running[0].id); switchTab('controls'); });
          actions.append(jumpBtn);
        }

        const dupBtn = el('button', 'cp-button', 'Duplicate');
        dupBtn.type = 'button';
        dupBtn.addEventListener('click', () => { fleetStore.duplicate(profile.id); render(); });
        actions.append(dupBtn);

        if (!profile.builtIn) {
          const renBtn = el('button', 'cp-button', 'Rename');
          renBtn.type = 'button';
          renBtn.addEventListener('click', () => askRename(profile));
          const delBtn = el('button', 'cp-button danger', 'Delete');
          delBtn.type = 'button';
          delBtn.addEventListener('click', async () => {
            if (modalHost?.ask) {
              const ok = await modalHost.ask({
                title: `Delete ${profile.name}?`,
                message: 'Removes this saved device profile. Running instances of it can keep running or be closed separately.',
                confirmLabel: 'Delete',
                danger: true,
              });
              if (!ok) return;
            }
            fleetStore.remove(profile.id);
            render();
          });
          actions.append(renBtn, delBtn);
        }

        li.append(top, meta, actions);
        return li;
      }));
    }
  }

  return { render, switchTab, syncSlotBar };
}
