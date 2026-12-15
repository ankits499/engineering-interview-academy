/* Engineering Interview Academy — Zero-Login Offline-First Supabase Sync */
(function (global) {
  const PENDING_KEY = 'eia_supa_pending_v1';
  const LAST_SYNC_KEY = 'eia_supa_last_sync_v1';

  let pushTimer = null;
  let syncInFlight = false;
  const listeners = [];

  function getConfig() {
    const base = global.EIA_SUPABASE_CONFIG || {};
    const url = String(base.url || '').trim().replace(/\/+$/, '');
    const anonKey = String(base.anonKey || '').trim();
    const profileId = String(base.profileId || 'ankit-default').trim();
    return { url, anonKey, profileId, configured: Boolean(url && anonKey && profileId) };
  }

  function setPending(flag) {
    try {
      if (flag) localStorage.setItem(PENDING_KEY, '1');
      else localStorage.removeItem(PENDING_KEY);
    } catch (e) {}
  }

  function isPending() {
    try { return localStorage.getItem(PENDING_KEY) === '1'; } catch (e) { return false; }
  }

  function getLastSync() {
    try { return Number(localStorage.getItem(LAST_SYNC_KEY) || 0); } catch (e) { return 0; }
  }

  function setLastSync(ts) {
    try { localStorage.setItem(LAST_SYNC_KEY, String(ts)); } catch (e) {}
  }

  function onUpdate(fn) {
    listeners.push(fn);
  }

  function notify(status, detail) {
    listeners.forEach((fn) => {
      try { fn(status, detail); } catch (e) {}
    });
  }

  async function apiFetch(path, options, cfg) {
    const c = cfg || getConfig();
    if (!c.configured) throw new Error('Supabase config missing.');
    const headers = Object.assign({
      'apikey': c.anonKey,
      'Content-Type': 'application/json'
    }, (options && options.headers) || {});
    // Legacy JWT anon keys (eyJ...) also accept Authorization Bearer; sb_publishable_ keys use apikey only.
    if (c.anonKey.startsWith('eyJ') && !headers['Authorization']) {
      headers['Authorization'] = 'Bearer ' + c.anonKey;
    }
    const res = await fetch(c.url + path, Object.assign({}, options, { headers }));
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) {
      const msg = (data && (data.message || data.error_description || data.msg || data.error)) || ('HTTP ' + res.status);
      const err = new Error(msg);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function mergeArrayUnion(a, b) {
    return Array.from(new Set([].concat(a || [], b || [])));
  }

  function mergeStates(local, remote, hasLocalPending) {
    if (!remote || typeof remote !== 'object') return local;
    if (!local || typeof local !== 'object') return remote;

    const localUpdated = Number(local.updatedAt || 0);
    const remoteUpdated = Number(remote.updatedAt || 0);
    const localReset = Number(local.resetAt || 0);
    const remoteReset = Number(remote.resetAt || 0);

    if (remoteReset > localUpdated && remoteReset >= localReset) {
      return Object.assign({}, remote);
    }
    if (localReset > remoteUpdated && localReset > remoteReset) {
      return Object.assign({}, local);
    }

    // When local has no un-pushed offline changes and remote is newer, adopt remote
    // verbatim so unmarks and bookmark deletions propagate cleanly across devices.
    if (!hasLocalPending && remoteUpdated > localUpdated) {
      return Object.assign({}, remote);
    }

    if (localUpdated > remoteUpdated && hasLocalPending) {
      return Object.assign({}, local);
    }

    const completed = {};
    const topicKeys = new Set([].concat(Object.keys(local.completed || {}), Object.keys(remote.completed || {})));
    topicKeys.forEach((k) => {
      completed[k] = mergeArrayUnion((local.completed || {})[k], (remote.completed || {})[k]);
    });

    const checklist = {};
    const ckKeys = new Set([].concat(Object.keys(local.checklist || {}), Object.keys(remote.checklist || {})));
    ckKeys.forEach((k) => {
      checklist[k] = mergeArrayUnion((local.checklist || {})[k], (remote.checklist || {})[k]);
    });

    const bmMap = new Map();
    [].concat(remote.bookmarks || [], local.bookmarks || []).forEach((b) => {
      if (!b || !b.key) return;
      const prev = bmMap.get(b.key);
      if (!prev || Number(b.savedAt || 0) >= Number(prev.savedAt || 0)) {
        bmMap.set(b.key, b);
      }
    });
    const bookmarks = Array.from(bmMap.values()).sort((a, b) => Number(b.savedAt || 0) - Number(a.savedAt || 0));

    const recentMap = new Map();
    [].concat(remote.recentChapters || [], local.recentChapters || []).forEach((r) => {
      if (!r || !r.chapterId) return;
      const k = (r.topicId || 'kafka') + '/' + r.chapterId;
      const prev = recentMap.get(k);
      if (!prev || Number(r.timestamp || 0) >= Number(prev.timestamp || 0)) {
        recentMap.set(k, r);
      }
    });
    const recentChapters = Array.from(recentMap.values())
      .sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0))
      .slice(0, 6);

    const localLvTs = local.lastVisited ? Number(local.lastVisited.timestamp || 0) : 0;
    const remoteLvTs = remote.lastVisited ? Number(remote.lastVisited.timestamp || 0) : 0;
    const lastVisited = remoteLvTs > localLvTs ? remote.lastVisited : (local.lastVisited || remote.lastVisited || null);

    const newestIsRemote = remoteUpdated > localUpdated;
    return {
      theme: newestIsRemote ? (remote.theme || local.theme || 'light') : (local.theme || remote.theme || 'light'),
      revisionMode: newestIsRemote ? Boolean(remote.revisionMode) : Boolean(local.revisionMode),
      completed,
      lastVisited,
      recentChapters,
      recentTopics: newestIsRemote ? (remote.recentTopics || local.recentTopics || []) : (local.recentTopics || remote.recentTopics || []),
      bookmarks,
      checklist,
      updatedAt: Math.max(localUpdated, remoteUpdated),
      resetAt: Math.max(localReset, remoteReset)
    };
  }

  async function pullAndMerge(getLocalState, applyMergedState) {
    if (syncInFlight) return null;
    const cfg = getConfig();
    if (!cfg.configured) return null;
    if (!navigator.onLine) {
      notify('offline');
      return null;
    }

    syncInFlight = true;
    notify('syncing');
    try {
      const rows = await apiFetch('/rest/v1/study_progress?id=eq.' + encodeURIComponent(cfg.profileId) + '&select=state,updated_at', {
        method: 'GET'
      }, cfg);

      const local = getLocalState();
      const remoteRow = Array.isArray(rows) && rows.length ? rows[0] : null;
      const remote = remoteRow ? remoteRow.state : null;

      const merged = mergeStates(local, remote, isPending());
      const localJson = JSON.stringify(local);
      const mergedJson = JSON.stringify(merged);
      const remoteJson = remote ? JSON.stringify(remote) : '';

      if (mergedJson !== localJson) {
        applyMergedState(merged);
      }

      if (!remote || mergedJson !== remoteJson || isPending()) {
        await apiFetch('/rest/v1/study_progress?on_conflict=id', {
          method: 'POST',
          headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
          body: JSON.stringify({
            id: cfg.profileId,
            state: merged,
            updated_at: new Date().toISOString()
          })
        }, cfg);
      }

      setPending(false);
      setLastSync(Date.now());
      notify('synced');
      return merged;
    } catch (e) {
      setPending(true);
      notify('error', e.message);
      return null;
    } finally {
      syncInFlight = false;
    }
  }

  async function pushNow(stateObj) {
    const cfg = getConfig();
    if (!cfg.configured) return false;
    if (!navigator.onLine) {
      setPending(true);
      notify('offline');
      return false;
    }

    try {
      notify('syncing');
      await apiFetch('/rest/v1/study_progress?on_conflict=id', {
        method: 'POST',
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({
          id: cfg.profileId,
          state: stateObj,
          updated_at: new Date().toISOString()
        })
      }, cfg);
      setPending(false);
      setLastSync(Date.now());
      notify('synced');
      return true;
    } catch (e) {
      setPending(true);
      notify('error', e.message);
      return false;
    }
  }

  function schedulePush(getStateFn) {
    const cfg = getConfig();
    if (!cfg.configured) return;
    setPending(true);
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushNow(getStateFn());
    }, 600);
  }

  global.EIA_SYNC = {
    getConfig,
    isPending,
    getLastSync,
    onUpdate,
    mergeStates,
    pullAndMerge,
    pushNow,
    schedulePush
  };
})(window);
