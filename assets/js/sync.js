/* Engineering Interview Academy — Offline-First Supabase Sync Client */
(function (global) {
  const SESSION_KEY = 'eia_supa_session_v1';
  const PENDING_KEY = 'eia_supa_pending_v1';
  const LAST_SYNC_KEY = 'eia_supa_last_sync_v1';
  const OVERRIDE_KEY = 'eia_supa_cfg_override_v1';

  let pushTimer = null;
  let syncInFlight = false;
  let listeners = [];

  function getConfig() {
    const base = global.EIA_SUPABASE_CONFIG || {};
    let override = {};
    try {
      override = JSON.parse(localStorage.getItem(OVERRIDE_KEY) || '{}') || {};
    } catch (e) {}
    const url = (override.url || base.url || '').trim().replace(/\/+$/, '');
    const anonKey = (override.anonKey || base.anonKey || '').trim();
    return { url, anonKey, configured: Boolean(url && anonKey) };
  }

  function saveConfigOverride(url, anonKey) {
    try {
      if (!url && !anonKey) {
        localStorage.removeItem(OVERRIDE_KEY);
      } else {
        localStorage.setItem(OVERRIDE_KEY, JSON.stringify({
          url: String(url || '').trim().replace(/\/+$/, ''),
          anonKey: String(anonKey || '').trim()
        }));
      }
    } catch (e) {}
    notify('config');
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(session) {
    try {
      if (!session) {
        localStorage.removeItem(SESSION_KEY);
      } else {
        const expiresAt = session.expires_at || (session.expires_in ? Math.floor(Date.now() / 1000) + Number(session.expires_in) : 0);
        localStorage.setItem(SESSION_KEY, JSON.stringify(Object.assign({}, session, { expires_at: expiresAt })));
      }
    } catch (e) {}
    notify('auth');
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

  function notify(reason, payload) {
    listeners.forEach((fn) => {
      try { fn(reason, payload); } catch (e) {}
    });
  }

  async function apiFetch(path, options, cfg) {
    const c = cfg || getConfig();
    if (!c.configured) throw new Error('Supabase is not configured yet.');
    const headers = Object.assign({
      'apikey': c.anonKey,
      'Content-Type': 'application/json'
    }, (options && options.headers) || {});
    const res = await fetch(c.url + path, Object.assign({}, options, { headers }));
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) {
      const msg = (data && (data.error_description || data.msg || data.message || data.error)) || ('HTTP ' + res.status);
      const err = new Error(msg);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  async function ensureValidSession() {
    const cfg = getConfig();
    if (!cfg.configured) return null;
    let session = getSession();
    if (!session || !session.access_token) return null;

    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at - nowSec < 60 && session.refresh_token) {
      try {
        const refreshed = await apiFetch('/auth/v1/token?grant_type=refresh_token', {
          method: 'POST',
          body: JSON.stringify({ refresh_token: session.refresh_token })
        }, cfg);
        saveSession(refreshed);
        session = getSession();
      } catch (e) {
        if (e.status === 400 || e.status === 401) {
          saveSession(null);
          return null;
        }
        throw e;
      }
    }
    return session;
  }

  async function handleAuthHashCallback() {
    const hash = window.location.hash || '';
    if (!hash.includes('access_token=')) return false;
    const params = new URLSearchParams(hash.replace(/^#/, ''));
    const accessToken = params.get('access_token');
    const refreshToken = params.get('refresh_token');
    const expiresIn = params.get('expires_in');
    if (!accessToken) return false;

    const cfg = getConfig();
    if (!cfg.configured) return false;

    try {
      const user = await apiFetch('/auth/v1/user', {
        method: 'GET',
        headers: { 'Authorization': 'Bearer ' + accessToken }
      }, cfg);
      saveSession({
        access_token: accessToken,
        refresh_token: refreshToken,
        expires_in: Number(expiresIn || 3600),
        user
      });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  async function signInWithPassword(email, password) {
    const data = await apiFetch('/auth/v1/token?grant_type=password', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim(), password })
    });
    saveSession(data);
    return data;
  }

  async function signUp(email, password) {
    const redirectTo = window.location.origin + window.location.pathname;
    const data = await apiFetch('/auth/v1/signup', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim(),
        password,
        options: { emailRedirectTo: redirectTo }
      })
    });
    if (data && data.access_token) saveSession(data);
    return data;
  }

  async function sendMagicLink(email) {
    const redirectTo = window.location.origin + window.location.pathname;
    await apiFetch('/auth/v1/otp', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim(),
        create_user: true,
        options: { emailRedirectTo: redirectTo }
      })
    });
    return true;
  }

  async function signOut() {
    const session = getSession();
    const cfg = getConfig();
    if (session && session.access_token && cfg.configured) {
      try {
        await apiFetch('/auth/v1/logout', {
          method: 'POST',
          headers: { 'Authorization': 'Bearer ' + session.access_token }
        }, cfg);
      } catch (e) {}
    }
    saveSession(null);
    setPending(false);
  }

  function mergeArrayUnion(a, b) {
    const set = new Set([].concat(a || [], b || []));
    return Array.from(set);
  }

  function mergeStates(local, remote, hasLocalPending) {
    if (!remote || typeof remote !== 'object') return local;
    if (!local || typeof local !== 'object') return remote;

    const localUpdated = Number(local.updatedAt || 0);
    const remoteUpdated = Number(remote.updatedAt || 0);
    const localReset = Number(local.resetAt || 0);
    const remoteReset = Number(remote.resetAt || 0);

    // Respect explicit progress resets if newer than the other side's edits
    if (remoteReset > localUpdated && remoteReset >= localReset) {
      return Object.assign({}, remote);
    }
    if (localReset > remoteUpdated && localReset > remoteReset) {
      return Object.assign({}, local);
    }

    // If local has no un-pushed offline changes and remote is newer, adopt remote
    // verbatim so unmarks and bookmark deletions propagate cleanly across devices.
    if (!hasLocalPending && remoteUpdated > localUpdated) {
      return Object.assign({}, remote);
    }

    // If local has newer changes and remote hasn't moved ahead, keep local
    if (localUpdated > remoteUpdated && hasLocalPending) {
      return Object.assign({}, local);
    }

    // Concurrent edits on both sides: union completed/checklist/bookmarks so nothing is lost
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
    if (!cfg.configured || !navigator.onLine) return null;

    syncInFlight = true;
    notify('syncing');
    try {
      const session = await ensureValidSession();
      if (!session || !session.user) {
        syncInFlight = false;
        notify('idle');
        return null;
      }

      const userId = session.user.id;
      const rows = await apiFetch('/rest/v1/study_progress?user_id=eq.' + encodeURIComponent(userId) + '&select=state,updated_at', {
        method: 'GET',
        headers: { 'Authorization': 'Bearer ' + session.access_token }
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
        await apiFetch('/rest/v1/study_progress?on_conflict=user_id', {
          method: 'POST',
          headers: {
            'Authorization': 'Bearer ' + session.access_token,
            'Prefer': 'resolution=merge-duplicates,return=minimal'
          },
          body: JSON.stringify({
            user_id: userId,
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
    const session = getSession();
    if (!session || !session.access_token) return false;

    if (!navigator.onLine) {
      setPending(true);
      notify('offline');
      return false;
    }

    try {
      const valid = await ensureValidSession();
      if (!valid || !valid.user) return false;
      notify('syncing');
      await apiFetch('/rest/v1/study_progress?on_conflict=user_id', {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + valid.access_token,
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify({
          user_id: valid.user.id,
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
    const session = getSession();
    if (!cfg.configured || !session) return;
    setPending(true);
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushNow(getStateFn());
    }, 800);
  }

  global.EIA_SYNC = {
    getConfig,
    saveConfigOverride,
    getSession,
    isPending,
    getLastSync,
    onUpdate,
    handleAuthHashCallback,
    signInWithPassword,
    signUp,
    sendMagicLink,
    signOut,
    pullAndMerge,
    pushNow,
    schedulePush
  };
})(window);
