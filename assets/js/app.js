/* Engineering Interview Academy — Shared Application Controller */
(function () {
  const ROOT = (document.documentElement.dataset.root || '.').replace(/\/+$/, '');
  const STORAGE_KEY = 'eia_state_v1';
  const INSTALL_DISMISSED_KEY = 'eia_install_dismissed_v1';

  function resolveUrl(relPath) {
    if (!relPath) return ROOT + '/index.html';
    if (/^(https?:|mailto:|#)/.test(relPath)) return relPath;
    return ROOT + '/' + relPath.replace(/^\/+/, '');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function defaultState() {
    return {
      theme: 'light',
      revisionMode: false,
      completed: {},
      lastVisited: null,
      recentChapters: [],
      recentTopics: [],
      bookmarks: [],
      checklist: {},
      updatedAt: 0,
      resetAt: 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed || {});
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  let refreshChapterCompletionFn = null;
  let refreshChecklistFn = null;

  function saveState(skipCloudPush) {
    if (!skipCloudPush) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota/private-mode storage errors gracefully
    }
    if (!skipCloudPush && window.EIA_SYNC) {
      window.EIA_SYNC.schedulePush(() => state);
    }
  }

  function refreshAllViews() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) themeBtn.textContent = state.theme === 'dark' ? 'Light' : 'Dark';

    const pageType = document.body.dataset.page;
    if (pageType === 'home') renderHomepage();
    else if (pageType === 'topics') renderTopicsGrid('topicsCatalogGrid');
    else if (pageType === 'kafka-landing') renderKafkaLanding();
    else if (pageType === 'chapter') {
      if (refreshChapterCompletionFn) refreshChapterCompletionFn();
      if (refreshChecklistFn) refreshChecklistFn();
      applyRevisionMode(state.revisionMode, true);
    }
    updateBookmarksUI();
  }

  function resetAllProgress() {
    if (!window.confirm('Reset all completed chapters, bookmarks, checklist progress, and reading history?')) {
      return false;
    }
    const now = Date.now();
    state = Object.assign(defaultState(), {
      theme: state.theme,
      revisionMode: state.revisionMode,
      updatedAt: now,
      resetAt: now
    });
    saveState(true);
    refreshAllViews();
    if (window.EIA_SYNC && window.EIA_SYNC.getSession()) {
      window.EIA_SYNC.pushNow(state);
    }
    return true;
  }

  function getCompletedList(topicId) {
    return Array.isArray(state.completed[topicId]) ? state.completed[topicId] : [];
  }

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function isIOSSafari() {
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    return isIOS && isSafari;
  }

  // ==================== HEADER & SHARED CHROME ====================
  function injectSharedChrome() {
    const pageType = document.body.dataset.page || 'portal';
    const hasSidebar = pageType === 'chapter';

    const header = document.createElement('header');
    header.className = 'top-header';
    header.innerHTML =
      '<div class="header-left">' +
        (hasSidebar ? '<button class="menu-toggle" id="menuToggle" aria-label="Toggle chapter menu">&#9776;</button>' : '') +
        '<a href="' + resolveUrl('index.html') + '" class="brand">' +
          '<span class="brand-mark" aria-hidden="true">' +
            '<svg viewBox="0 0 64 64"><path d="M16 20h32M16 32h20M16 44h32" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="32" r="5" fill="#3b82f6"/></svg>' +
          '</span>' +
          '<span class="brand-text">' +
            '<span class="brand-title">Engineering Interview Academy</span>' +
            '<span class="brand-sub">Learn. Understand. Crack Interviews.</span>' +
          '</span>' +
        '</a>' +
      '</div>' +
      '<div class="header-actions">' +
        '<button class="search-trigger" id="searchTrigger" type="button" aria-label="Search study portal">' +
          '<span class="search-trigger-left"><span aria-hidden="true">&#128269;</span><span class="search-trigger-label">Search topics, Q&amp;As...</span></span>' +
          '<span class="kbd-hint">/</span>' +
        '</button>' +
        '<button class="btn-header" id="bookmarksBtn" type="button" aria-label="Open bookmarks">&#9734; <span class="btn-label-desktop">Saved</span> (<span id="bookmarkCount">0</span>)</button>' +
        '<button class="btn-header" id="syncBtn" type="button" aria-label="Cloud sync and reset"><span class="sync-dot" id="syncHeaderDot"></span><span class="btn-label-desktop" id="syncHeaderLabel">Sync</span></button>' +
        '<button class="btn-header" id="themeBtn" type="button" aria-label="Toggle color theme">Dark</button>' +
      '</div>';

    const progressLine = document.createElement('div');
    progressLine.className = 'scroll-progress';
    progressLine.id = 'scrollProgress';

    const bookmarksDrawer = document.createElement('aside');
    bookmarksDrawer.className = 'bookmarks-drawer';
    bookmarksDrawer.id = 'bookmarksDrawer';
    bookmarksDrawer.setAttribute('aria-label', 'Bookmarked sections');
    bookmarksDrawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<strong style="font-size:14px;">Bookmarked Sections</strong>' +
        '<button class="btn-header" id="closeBookmarks" type="button" style="height:28px;padding:0 9px;font-size:12px;">Close</button>' +
      '</div>' +
      '<div id="bookmarksList" style="font-size:13px;color:var(--text-muted);"></div>';

    const searchModal = document.createElement('div');
    searchModal.className = 'modal-overlay';
    searchModal.id = 'searchModal';
    searchModal.setAttribute('role', 'dialog');
    searchModal.setAttribute('aria-modal', 'true');
    searchModal.setAttribute('aria-label', 'Global search');
    searchModal.innerHTML =
      '<div class="search-modal">' +
        '<div class="search-modal-head">' +
          '<span aria-hidden="true">&#128269;</span>' +
          '<input type="search" id="globalSearchInput" placeholder="Search Kafka, KRaft, ISR, outbox, Q&amp;As..." autocomplete="off" />' +
          '<button class="btn-header" id="closeSearchModal" type="button" style="height:30px;padding:0 10px;font-size:12px;">Esc</button>' +
        '</div>' +
        '<div class="search-modal-body" id="globalSearchResults">' +
          '<div style="padding:14px 16px;font-size:13px;color:var(--text-muted);">Type at least 2 characters to search across chapters, headings, Q&amp;As, scenarios, and glossary terms.</div>' +
        '</div>' +
      '</div>';

    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.id = 'imgLightbox';
    lightbox.setAttribute('aria-label', 'Enlarged diagram view');
    lightbox.innerHTML = '<img id="imgLightboxTarget" src="" alt="" />';

    const swToast = document.createElement('div');
    swToast.className = 'sw-toast';
    swToast.id = 'swUpdateToast';
    swToast.innerHTML =
      '<span>Study guide update ready.</span>' +
      '<button class="btn-primary" id="swReloadBtn" type="button" style="padding:5px 11px;font-size:12px;">Refresh</button>';

    const syncModal = document.createElement('div');
    syncModal.className = 'modal-overlay';
    syncModal.id = 'syncModal';
    syncModal.setAttribute('role', 'dialog');
    syncModal.setAttribute('aria-modal', 'true');
    syncModal.setAttribute('aria-label', 'Cloud Sync and Progress');
    syncModal.innerHTML =
      '<div class="sync-modal">' +
        '<div class="sync-modal-head">' +
          '<strong style="font-size:15px;">Cloud Sync &amp; Progress</strong>' +
          '<button class="btn-header" id="closeSyncModal" type="button" style="height:30px;padding:0 10px;font-size:12px;">Close</button>' +
        '</div>' +
        '<div class="sync-modal-body" id="syncModalBody"></div>' +
      '</div>';

    document.body.prepend(swToast, syncModal, lightbox, searchModal, bookmarksDrawer, progressLine, header);
  }

  // ==================== THEME & MERMAID ====================
  function prepareMermaidSources() {
    document.querySelectorAll('.mermaid').forEach((el) => {
      if (!el.dataset.source) {
        el.dataset.source = el.innerHTML
          .replace(/<br\s*\/?>/gi, '<br/>')
          .replace(/&gt;/g, '>')
          .replace(/&lt;/g, '<')
          .replace(/&amp;/g, '&')
          .replace(/&rarr;/g, '→')
          .trim();
      }
    });
  }

  function renderMermaid(themeMode) {
    const els = document.querySelectorAll('.mermaid');
    if (!els.length) return;
    if (typeof window.mermaid === 'undefined') {
      els.forEach((el) => {
        if (!el.querySelector('svg')) {
          el.innerHTML = '<pre style="text-align:left;font-size:12px;margin:0;white-space:pre-wrap;">' +
            escapeHtml(el.dataset.source) + '</pre>';
        }
      });
      return;
    }
    window.mermaid.initialize({
      startOnLoad: false,
      theme: themeMode === 'dark' ? 'dark' : 'neutral',
      securityLevel: 'loose',
      flowchart: { useMaxWidth: true, htmlLabels: true, curve: 'basis' },
      sequence: { useMaxWidth: true }
    });
    els.forEach((el, idx) => {
      const src = el.dataset.source;
      if (!src) return;
      const id = 'mmd-' + idx + '-' + Date.now();
      window.mermaid.render(id, src).then((res) => {
        el.innerHTML = res.svg;
      }).catch(() => {
        el.innerHTML = '<pre style="text-align:left;font-size:12px;margin:0;white-space:pre-wrap;">' + escapeHtml(src) + '</pre>';
      });
    });
  }

  function applyTheme(t, skipSave) {
    state.theme = t === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = state.theme === 'dark' ? 'Light' : 'Dark';
    if (!skipSave) saveState();
    renderMermaid(state.theme);
  }

  // ==================== BOOKMARKS ====================
  function toggleBookmark(item) {
    const idx = state.bookmarks.findIndex((b) => b.key === item.key);
    if (idx >= 0) {
      state.bookmarks.splice(idx, 1);
    } else {
      state.bookmarks.unshift(Object.assign({}, item, { savedAt: Date.now() }));
    }
    saveState();
    updateBookmarksUI();
  }

  function updateBookmarksUI() {
    const countEl = document.getElementById('bookmarkCount');
    if (countEl) countEl.textContent = state.bookmarks.length;

    document.querySelectorAll('[data-bm-key]').forEach((btn) => {
      const saved = state.bookmarks.some((b) => b.key === btn.dataset.bmKey);
      btn.classList.toggle('bookmarked', saved);
      btn.classList.toggle('saved', saved);
      if (btn.classList.contains('btn-bookmark')) {
        btn.textContent = saved ? '★ Bookmarked' : '☆ Bookmark';
      } else {
        btn.textContent = saved ? '★' : '☆';
      }
    });

    const list = document.getElementById('bookmarksList');
    if (list) {
      if (!state.bookmarks.length) {
        list.innerHTML = 'No saved bookmarks yet. Click ☆ on any chapter or section heading to save it.';
      } else {
        list.innerHTML = state.bookmarks.map((b) =>
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--border-color);gap:8px;">' +
            '<a href="' + resolveUrl(b.url) + '" style="color:var(--text-primary);text-decoration:none;flex:1;min-width:0;">' +
              '<div style="font-weight:600;font-size:13px;color:var(--accent);">' + escapeHtml(b.title) + '</div>' +
              (b.meta ? '<div style="font-size:11.5px;color:var(--text-muted);">' + escapeHtml(b.meta) + '</div>' : '') +
            '</a>' +
            '<button type="button" data-remove-bm="' + escapeHtml(b.key) + '" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:16px;padding:0 4px;" title="Remove">&times;</button>' +
          '</div>'
        ).join('');
      }
    }

    const homeBm = document.getElementById('homeBookmarks');
    if (homeBm) {
      if (!state.bookmarks.length) {
        homeBm.innerHTML = '<p style="margin:0;font-size:13.5px;color:var(--text-muted);">No bookmarks yet. Open a chapter and click ☆ on any section to save it here.</p>';
      } else {
        homeBm.innerHTML = state.bookmarks.slice(0, 6).map((b) =>
          '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-color);gap:10px;">' +
            '<a href="' + resolveUrl(b.url) + '" style="text-decoration:none;flex:1;min-width:0;">' +
              '<div style="font-weight:600;font-size:14px;color:var(--accent);">' + escapeHtml(b.title) + '</div>' +
              '<div style="font-size:12px;color:var(--text-muted);">' + escapeHtml(b.meta || '') + '</div>' +
            '</a>' +
            '<button type="button" data-remove-bm="' + escapeHtml(b.key) + '" style="background:none;border:none;color:var(--text-muted);cursor:pointer;font-size:16px;" aria-label="Remove bookmark">&times;</button>' +
          '</div>'
        ).join('');
      }
    }
  }

  // ==================== GLOBAL SEARCH ====================
  function setupSearch() {
    const trigger = document.getElementById('searchTrigger');
    const modal = document.getElementById('searchModal');
    const input = document.getElementById('globalSearchInput');
    const results = document.getElementById('globalSearchResults');
    const closeBtn = document.getElementById('closeSearchModal');
    if (!trigger || !modal || !input || !results) return;

    function openModal() {
      modal.classList.add('open');
      setTimeout(() => input.focus(), 40);
    }

    function closeModal() {
      modal.classList.remove('open');
    }

    trigger.addEventListener('click', openModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA';
      if ((e.key === '/' && !inInput && !e.metaKey && !e.ctrlKey) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        openModal();
      } else if (e.key === 'Escape') {
        closeModal();
        const drawer = document.getElementById('bookmarksDrawer');
        if (drawer) drawer.classList.remove('open');
        const lb = document.getElementById('imgLightbox');
        if (lb) lb.classList.remove('open');
        const sm = document.getElementById('syncModal');
        if (sm) sm.classList.remove('open');
      }
    });

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) {
        results.innerHTML = '<div style="padding:14px 16px;font-size:13px;color:var(--text-muted);">Type at least 2 characters to search across topics, chapters, Q&amp;As, and glossary terms.</div>';
        return;
      }
      const index = window.EIA_SEARCH_INDEX || [];
      const terms = q.split(/\s+/);
      const scored = [];
      for (const item of index) {
        const hay = (item.title + ' ' + item.chapter + ' ' + item.excerpt + ' ' + (item.keywords || '')).toLowerCase();
        if (terms.every((t) => hay.includes(t))) {
          const titleMatch = terms.every((t) => item.title.toLowerCase().includes(t)) ? 2 : 0;
          scored.push({ item, score: titleMatch + (item.type === 'chapter' ? 1 : 0) });
        }
      }
      scored.sort((a, b) => b.score - a.score);
      const top = scored.slice(0, 18);

      if (!top.length) {
        results.innerHTML = '<div style="padding:16px;font-size:13.5px;color:var(--text-muted);">No matches found for &ldquo;' + escapeHtml(input.value.trim()) + '&rdquo;.</div>';
        return;
      }

      results.innerHTML = top.map(({ item }) =>
        '<a class="search-result-item" href="' + resolveUrl(item.url) + '">' +
          '<div class="search-result-top">' +
            '<span class="search-result-title">' + escapeHtml(item.title) + '</span>' +
            '<span class="search-result-meta">' + escapeHtml(item.topic + ' • ' + item.chapter) + '</span>' +
          '</div>' +
          (item.excerpt ? '<div class="search-result-excerpt">' + escapeHtml(item.excerpt) + '</div>' : '') +
        '</a>'
      ).join('');
    });

    results.addEventListener('click', (e) => {
      const link = e.target.closest('a.search-result-item');
      if (link) {
        closeModal();
        const href = link.getAttribute('href') || '';
        const hashIdx = href.indexOf('#');
        if (hashIdx >= 0) {
          setTimeout(() => revealTargetHash(href.slice(hashIdx)), 60);
        }
      }
    });
  }

  // ==================== HOMEPAGE & PORTAL VIEWS ====================
  function renderHomepage() {
    const catalog = window.EIA_CATALOG;
    if (!catalog) return;

    const kafka = catalog.getTopic('kafka');
    const kafkaDone = getCompletedList('kafka');
    const pct = kafka ? Math.round((kafkaDone.length / kafka.chapterCount) * 100) : 0;

    // Overall progress widget
    const progressEl = document.getElementById('overallProgress');
    if (progressEl && kafka) {
      const sync = window.EIA_SYNC;
      const session = sync ? sync.getSession() : null;
      const syncLabel = session && session.user ? ('Synced (' + session.user.email + ')') : 'Local only';
      progressEl.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">' +
          '<strong style="font-size:15px;">Apache Kafka Mastery</strong>' +
          '<span style="font-family:var(--font-mono);font-size:13px;color:var(--text-secondary);">' + kafkaDone.length + ' / ' + kafka.chapterCount + ' chapters (' + pct + '%)</span>' +
        '</div>' +
        '<div class="progress-track" style="height:8px;margin-bottom:12px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:14px;font-size:13px;color:var(--text-muted);margin-bottom:12px;">' +
          '<span>Available guides: <strong style="color:var(--text-primary);">1</strong></span>' +
          '<span>Total study time: <strong style="color:var(--text-primary);">~' + kafka.totalMinutes + ' min</strong></span>' +
          '<span>Saved bookmarks: <strong style="color:var(--text-primary);">' + state.bookmarks.length + '</strong></span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid var(--border-color);font-size:12.5px;">' +
          '<span style="color:var(--text-muted);">Cloud Sync: <strong style="color:var(--text-primary);">' + escapeHtml(syncLabel) + '</strong></span>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" class="btn-secondary" id="homeOpenSyncBtn" style="padding:5px 10px;font-size:12px;">Manage Sync</button>' +
            '<button type="button" class="btn-danger" id="homeResetProgressBtn" style="padding:5px 10px;font-size:12px;">Reset Progress</button>' +
          '</div>' +
        '</div>';
      const syncBtn = document.getElementById('homeOpenSyncBtn');
      if (syncBtn) syncBtn.addEventListener('click', () => openSyncModal());
      const resetBtn = document.getElementById('homeResetProgressBtn');
      if (resetBtn) resetBtn.addEventListener('click', () => resetAllProgress());
    }

    // Continue Learning widget
    const contEl = document.getElementById('continueLearning');
    if (contEl && kafka) {
      const lv = state.lastVisited;
      if (lv && lv.url) {
        contEl.innerHTML =
          '<div style="font-family:var(--font-mono);font-size:11.5px;color:var(--accent);text-transform:uppercase;margin-bottom:4px;">Resume where you left off</div>' +
          '<h3 style="margin:0 0 6px;font-size:18px;">' + escapeHtml(lv.title) + '</h3>' +
          '<p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">' + escapeHtml(lv.topicTitle || 'Apache Kafka') + '</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<a class="btn-primary" href="' + resolveUrl(lv.url) + '">Continue Reading &rarr;</a>' +
            '<a class="btn-secondary" href="' + resolveUrl('topics/kafka/index.html') + '">All Chapters</a>' +
          '</div>';
      } else {
        contEl.innerHTML =
          '<div style="font-family:var(--font-mono);font-size:11.5px;color:var(--accent);text-transform:uppercase;margin-bottom:4px;">Recommended starting point</div>' +
          '<h3 style="margin:0 0 6px;font-size:18px;">Ch 01: Understanding Kafka</h3>' +
          '<p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">Start with the distributed commit log model and how Kafka differs from RabbitMQ &amp; Redis.</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
            '<a class="btn-primary" href="' + resolveUrl('topics/kafka/chapter-01.html') + '">Start Chapter 1 &rarr;</a>' +
            '<a class="btn-secondary" href="' + resolveUrl('topics/kafka/index.html') + '">Browse 14 Chapters</a>' +
          '</div>';
      }
    }

    // Recently visited chapters
    const recentEl = document.getElementById('recentChapters');
    if (recentEl) {
      if (!state.recentChapters || !state.recentChapters.length) {
        recentEl.innerHTML = '<p style="margin:0;font-size:13.5px;color:var(--text-muted);">No chapters visited yet. Start with Chapter 1 to build your reading history.</p>';
      } else {
        recentEl.innerHTML = state.recentChapters.slice(0, 5).map((r) =>
          '<a href="' + resolveUrl(r.url) + '" style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border-color);text-decoration:none;gap:10px;">' +
            '<span style="font-weight:600;font-size:14px;color:var(--text-primary);">' + escapeHtml(r.title) + '</span>' +
            '<span style="font-family:var(--font-mono);font-size:11.5px;color:var(--text-muted);flex-shrink:0;">' + escapeHtml(r.topicTitle || 'Kafka') + '</span>' +
          '</a>'
        ).join('');
      }
    }

    // Topics grid
    renderTopicsGrid('topicsGrid');
  }

  function renderTopicsGrid(containerId) {
    const grid = document.getElementById(containerId);
    const catalog = window.EIA_CATALOG;
    if (!grid || !catalog) return;

    grid.innerHTML = catalog.TOPICS.map((t) => {
      if (t.status === 'available') {
        const done = getCompletedList(t.id).length;
        const pct = Math.round((done / t.chapterCount) * 100);
        return (
          '<a class="topic-card available" href="' + resolveUrl(t.url) + '">' +
            '<div>' +
              '<div class="topic-card-top">' +
                '<h3>' + escapeHtml(t.title) + '</h3>' +
                '<span class="status-badge status-ready">Available</span>' +
              '</div>' +
              '<p>' + escapeHtml(t.description) + '</p>' +
            '</div>' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted);margin-bottom:6px;">' +
                '<span>' + t.chapterCount + ' chapters &bull; ~' + t.totalMinutes + ' min</span>' +
                '<span>' + pct + '% complete</span>' +
              '</div>' +
              '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
            '</div>' +
          '</a>'
        );
      }
      return (
        '<div class="topic-card coming-soon" aria-disabled="true">' +
          '<div>' +
            '<div class="topic-card-top">' +
              '<h3>' + escapeHtml(t.title) + '</h3>' +
              '<span class="status-badge status-soon">Coming Soon</span>' +
            '</div>' +
            '<p>' + escapeHtml(t.description) + '</p>' +
          '</div>' +
          '<div style="font-size:12px;color:var(--text-muted);">Planned study guide</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderKafkaLanding() {
    const catalog = window.EIA_CATALOG;
    if (!catalog) return;
    const kafka = catalog.getTopic('kafka');
    if (!kafka) return;

    const doneList = getCompletedList('kafka');
    const pct = Math.round((doneList.length / kafka.chapterCount) * 100);

    const statsEl = document.getElementById('kafkaProgressStrip');
    if (statsEl) {
      const lv = state.lastVisited && state.lastVisited.topicId === 'kafka' ? state.lastVisited : null;
      statsEl.innerHTML =
        '<div class="stat-tile"><div class="stat-val">' + kafka.chapterCount + '</div><div class="stat-lbl">Total Chapters</div></div>' +
        '<div class="stat-tile"><div class="stat-val">' + doneList.length + ' / ' + kafka.chapterCount + '</div><div class="stat-lbl">Completed (' + pct + '%)</div></div>' +
        '<div class="stat-tile"><div class="stat-val">~' + kafka.totalMinutes + ' min</div><div class="stat-lbl">Estimated Reading</div></div>' +
        '<div class="stat-tile"><div class="stat-val" style="font-size:14px;line-height:1.35;">' + (lv ? escapeHtml(lv.title) : 'Not started') + '</div><div class="stat-lbl">Last Visited</div></div>';
    }

    const barEl = document.getElementById('kafkaProgressBar');
    if (barEl) barEl.style.width = pct + '%';

    const ctaEl = document.getElementById('kafkaPrimaryCta');
    if (ctaEl) {
      const lv = state.lastVisited && state.lastVisited.topicId === 'kafka' ? state.lastVisited : null;
      if (lv && lv.url) {
        ctaEl.href = resolveUrl(lv.url);
        ctaEl.textContent = 'Continue: ' + lv.title + ' →';
      } else {
        ctaEl.href = resolveUrl('topics/kafka/chapter-01.html');
        ctaEl.textContent = 'Start Chapter 1 →';
      }
    }

    const modWrap = document.getElementById('kafkaModules');
    if (modWrap) {
      modWrap.innerHTML = kafka.modules.map((mod) => {
        const rows = mod.chapters.map((ch) => {
          const isDone = doneList.includes(ch.id);
          return (
            '<a class="chapter-list-item" href="' + resolveUrl(ch.url) + '">' +
              '<div class="chapter-list-left">' +
                '<span class="chapter-index-badge">' + ch.num + '</span>' +
                '<div>' +
                  '<div class="chapter-list-title">' + escapeHtml(ch.title) + '</div>' +
                  '<div class="chapter-list-desc">' + escapeHtml(ch.desc) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="chapter-list-right">' +
                '<span>' + escapeHtml(ch.timeLabel || (ch.minutes + ' min')) + '</span>' +
                '<span class="done-pill ' + (isDone ? 'is-done' : '') + '">' + (isDone ? 'Completed' : 'Unread') + '</span>' +
              '</div>' +
            '</a>'
          );
        }).join('');
        return (
          '<section class="module-block">' +
            '<div class="module-header">' +
              '<h3>' + escapeHtml(mod.title) + '</h3>' +
              '<span class="module-meta">' + mod.chapters.length + ' chapters</span>' +
            '</div>' +
            rows +
          '</section>'
        );
      }).join('');
    }
  }

  // ==================== CHAPTER PAGE ====================
  function revealTargetHash(hash) {
    if (!hash) return;
    const id = hash.replace(/^#/, '');
    const target = document.getElementById(id);
    if (!target) return;
    if (state.revisionMode && target.closest('.deep-detail')) {
      applyRevisionMode(false);
    }
    if (target.tagName === 'DETAILS') target.open = true;
    const parentDetails = target.closest('details.collapsible');
    if (parentDetails) parentDetails.open = true;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function applyRevisionMode(on, skipSave) {
    state.revisionMode = !!on;
    document.body.classList.toggle('revision-mode', state.revisionMode);
    const btn = document.getElementById('revisionBtn');
    if (btn) btn.classList.toggle('active', state.revisionMode);
    if (!skipSave) saveState();
  }

  function setupChapterPage() {
    const topicId = document.body.dataset.topic || 'kafka';
    const chapterId = document.body.dataset.chapter;
    const catalog = window.EIA_CATALOG;
    if (!catalog || !chapterId) return;

    const topic = catalog.getTopic(topicId);
    const allChapters = catalog.getAllChapters(topicId);
    const allItems = allChapters.concat(topic.extras || []);
    const currentItem = allItems.find((c) => c.id === chapterId);
    const isCoreChapter = allChapters.some((c) => c.id === chapterId);

    // Record visit
    if (currentItem) {
      const visitEntry = {
        topicId,
        topicTitle: topic.title,
        chapterId: currentItem.id,
        title: (currentItem.num === 'GL' || currentItem.num === 'CK' ? currentItem.title : 'Ch ' + currentItem.num + ': ' + currentItem.title),
        url: currentItem.url,
        timestamp: Date.now()
      };
      state.lastVisited = visitEntry;
      state.recentChapters = [visitEntry].concat(
        (state.recentChapters || []).filter((r) => !(r.topicId === topicId && r.chapterId === currentItem.id))
      ).slice(0, 6);
      state.recentTopics = [{ id: topicId, title: topic.title, url: topic.url, timestamp: Date.now() }].concat(
        (state.recentTopics || []).filter((t) => t.id !== topicId)
      ).slice(0, 4);
      saveState();
    }

    // Render Sidebar
    const sidebar = document.getElementById('chapterSidebar');
    if (sidebar && topic) {
      const doneList = getCompletedList(topicId);
      const pct = Math.round((doneList.length / topic.chapterCount) * 100);
      let html =
        '<a class="sidebar-back" href="' + resolveUrl(topic.url) + '">&larr; All Kafka Chapters</a>' +
        '<div class="sidebar-progress">' +
          '<div class="sidebar-progress-top"><span>Kafka Progress</span><span id="sidebarProgressText">' + doneList.length + ' / ' + topic.chapterCount + '</span></div>' +
          '<div class="progress-track"><div class="progress-fill" id="sidebarProgressFill" style="width:' + pct + '%"></div></div>' +
        '</div>';

      topic.modules.forEach((mod) => {
        html += '<div class="sidebar-group-label">' + escapeHtml(mod.title) + '</div><ul class="nav-list">';
        mod.chapters.forEach((ch) => {
          const active = ch.id === chapterId ? ' active' : '';
          const done = doneList.includes(ch.id) ? ' completed' : '';
          html +=
            '<li class="nav-item"><a class="nav-link' + active + done + '" data-ch="' + ch.id + '" href="' + resolveUrl(ch.url) + '">' +
              '<span class="nav-num">' + ch.num + '</span>' +
              '<span class="nav-title">' + escapeHtml(ch.title) + '</span>' +
              '<span class="nav-done-dot"></span>' +
            '</a></li>';
        });
        html += '</ul>';
      });

      if (topic.extras && topic.extras.length) {
        html += '<div class="sidebar-group-label">Reference</div><ul class="nav-list">';
        topic.extras.forEach((ex) => {
          const active = ex.id === chapterId ? ' active' : '';
          html +=
            '<li class="nav-item"><a class="nav-link' + active + '" href="' + resolveUrl(ex.url) + '">' +
              '<span class="nav-num">' + ex.num + '</span>' +
              '<span class="nav-title">' + escapeHtml(ex.title) + '</span>' +
            '</a></li>';
        });
        html += '</ul>';
      }
      sidebar.innerHTML = html;
    }

    // Mobile drawer toggle
    const menuToggle = document.getElementById('menuToggle');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (menuToggle && sidebar) {
      const closeDrawer = () => {
        sidebar.classList.remove('open');
        if (backdrop) backdrop.classList.remove('open');
      };
      menuToggle.addEventListener('click', () => {
        const opening = !sidebar.classList.contains('open');
        sidebar.classList.toggle('open', opening);
        if (backdrop) backdrop.classList.toggle('open', opening);
      });
      if (backdrop) backdrop.addEventListener('click', closeDrawer);
    }

    // Wrap h3 children cleanly and inject topic bookmark button
    const tocList = [];
    document.querySelectorAll('.chapter-article h3[id]').forEach((h3) => {
      const rawTitle = h3.textContent.trim();
      const span = document.createElement('span');
      span.className = 'h3-text';
      while (h3.firstChild) {
        span.appendChild(h3.firstChild);
      }
      h3.appendChild(span);

      const bmKey = topicId + '/' + chapterId + '#' + h3.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'topic-bm';
      btn.dataset.bmKey = bmKey;
      btn.dataset.bmTitle = rawTitle;
      btn.dataset.bmMeta = (currentItem ? currentItem.title : 'Kafka');
      btn.dataset.bmUrl = (currentItem ? currentItem.url : '') + '#' + h3.id;
      btn.title = 'Bookmark this section';
      btn.setAttribute('aria-label', 'Bookmark ' + rawTitle);
      btn.textContent = '☆';
      h3.appendChild(btn);

      tocList.push({ id: h3.id, title: rawTitle });
    });

    // Render inline TOC if container exists and has >= 2 headings
    const tocBox = document.getElementById('inlineToc');
    if (tocBox) {
      if (tocList.length >= 2) {
        tocBox.innerHTML =
          '<div class="inline-toc-title">On This Page</div>' +
          '<ul>' + tocList.map((t) => '<li><a href="#' + escapeHtml(t.id) + '">' + escapeHtml(t.title) + '</a></li>').join('') + '</ul>';
      } else {
        tocBox.style.display = 'none';
      }
    }

    // Completion controls (top + mobile bottom bar)
    function refreshCompletion() {
      const doneList = getCompletedList(topicId);
      const isDone = doneList.includes(chapterId);
      document.querySelectorAll('.btn-complete, .mob-complete').forEach((btn) => {
        btn.classList.toggle('completed', isDone);
        btn.textContent = isDone ? '✓ Completed' : (btn.classList.contains('mob-complete') ? 'Complete' : 'Mark Completed');
      });
      const textEl = document.getElementById('sidebarProgressText');
      const fillEl = document.getElementById('sidebarProgressFill');
      if (textEl) textEl.textContent = doneList.length + ' / ' + topic.chapterCount;
      if (fillEl) fillEl.style.width = Math.round((doneList.length / topic.chapterCount) * 100) + '%';
      document.querySelectorAll('.sidebar .nav-link[data-ch]').forEach((a) => {
        a.classList.toggle('completed', doneList.includes(a.dataset.ch));
      });
    }
    refreshChapterCompletionFn = refreshCompletion;

    function toggleComplete() {
      const doneList = getCompletedList(topicId).slice();
      const idx = doneList.indexOf(chapterId);
      if (idx >= 0) doneList.splice(idx, 1);
      else doneList.push(chapterId);
      state.completed[topicId] = doneList;
      saveState();
      refreshCompletion();
    }

    if (isCoreChapter) {
      document.querySelectorAll('.btn-complete').forEach((btn) => btn.addEventListener('click', toggleComplete));
    }

    // Chapter pager & mobile bottom bar
    const curIdx = allItems.findIndex((c) => c.id === chapterId);
    const prevItem = curIdx > 0 ? allItems[curIdx - 1] : null;
    const nextItem = curIdx >= 0 && curIdx < allItems.length - 1 ? allItems[curIdx + 1] : null;

    const pagerEl = document.getElementById('chapterPager');
    if (pagerEl) {
      let pagerHtml = '';
      if (prevItem) {
        pagerHtml += '<a class="pager-card prev" href="' + resolveUrl(prevItem.url) + '"><span class="pager-label">&larr; Previous</span><span class="pager-title">' + escapeHtml(prevItem.title) + '</span></a>';
      } else {
        pagerHtml += '<a class="pager-card prev" href="' + resolveUrl(topic.url) + '"><span class="pager-label">&larr; Topic Home</span><span class="pager-title">All Kafka Chapters</span></a>';
      }
      if (nextItem) {
        pagerHtml += '<a class="pager-card next" href="' + resolveUrl(nextItem.url) + '"><span class="pager-label">Next &rarr;</span><span class="pager-title">' + escapeHtml(nextItem.title) + '</span></a>';
      } else {
        pagerHtml += '<a class="pager-card next" href="' + resolveUrl(topic.url) + '"><span class="pager-label">Finish &rarr;</span><span class="pager-title">Back to Kafka Chapters</span></a>';
      }
      pagerEl.innerHTML = pagerHtml;
    }

    // Mobile bottom bar
    if (currentItem) {
      document.body.classList.add('has-chapter-bar');
      const mobBar = document.createElement('nav');
      mobBar.className = 'mobile-bottom-bar';
      mobBar.setAttribute('aria-label', 'Chapter navigation');
      mobBar.innerHTML =
        (prevItem
          ? '<a href="' + resolveUrl(prevItem.url) + '">&larr; Prev</a>'
          : '<a href="' + resolveUrl(topic.url) + '">Topics</a>') +
        (isCoreChapter
          ? '<button type="button" class="mob-complete">Complete</button>'
          : '<a href="' + resolveUrl(topic.url) + '">Chapters</a>') +
        (nextItem
          ? '<a href="' + resolveUrl(nextItem.url) + '">Next &rarr;</a>'
          : '<a href="' + resolveUrl('index.html') + '">Home</a>');
      document.body.appendChild(mobBar);
      const mobBtn = mobBar.querySelector('.mob-complete');
      if (mobBtn) mobBtn.addEventListener('click', toggleComplete);
    }

    refreshCompletion();

    // Quick revision toggle
    const revBtn = document.getElementById('revisionBtn');
    const exitRevBtn = document.getElementById('exitRevisionBtn');
    if (revBtn) revBtn.addEventListener('click', () => applyRevisionMode(!state.revisionMode));
    if (exitRevBtn) exitRevBtn.addEventListener('click', () => applyRevisionMode(false));
    applyRevisionMode(state.revisionMode, true);

    // Q&A filters & expand/collapse
    document.querySelectorAll('[data-qa-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const level = btn.dataset.qaFilter;
        document.querySelectorAll('[data-qa-filter]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.qa-item').forEach((item) => {
          item.style.display = (level === 'all' || item.dataset.level === level) ? '' : 'none';
        });
      });
    });

    const expandAll = document.getElementById('expandAllQa');
    const collapseAll = document.getElementById('collapseAllQa');
    if (expandAll) expandAll.addEventListener('click', () => {
      document.querySelectorAll('details.collapsible').forEach((d) => { d.open = true; });
    });
    if (collapseAll) collapseAll.addEventListener('click', () => {
      document.querySelectorAll('details.collapsible').forEach((d) => { d.open = false; });
    });

    // Self-assessment checklist persistence
    const checkInputs = document.querySelectorAll('.check-item input[type="checkbox"]');
    if (checkInputs.length) {
      const savedChecks = Array.isArray(state.checklist[topicId]) ? state.checklist[topicId] : [];
      function updateChecklist() {
        const current = Array.isArray(state.checklist[topicId]) ? state.checklist[topicId] : [];
        let count = 0;
        checkInputs.forEach((inp) => {
          const on = current.includes(inp.value);
          inp.checked = on;
          inp.closest('.check-item').classList.toggle('checked', on);
          if (on) count++;
        });
        const scoreEl = document.getElementById('checklistScore');
        if (scoreEl) scoreEl.textContent = count + ' / ' + checkInputs.length + ' ready';
      }
      if (!state.checklist[topicId]) state.checklist[topicId] = savedChecks;
      refreshChecklistFn = updateChecklist;
      checkInputs.forEach((inp) => {
        inp.addEventListener('change', () => {
          const arr = Array.isArray(state.checklist[topicId]) ? state.checklist[topicId].slice() : [];
          if (inp.checked && !arr.includes(inp.value)) arr.push(inp.value);
          if (!inp.checked) {
            const idx = arr.indexOf(inp.value);
            if (idx >= 0) arr.splice(idx, 1);
          }
          state.checklist[topicId] = arr;
          saveState();
          updateChecklist();
        });
      });
      updateChecklist();
    }

    // Print: expand closed collapsibles while printing
    let closedBeforePrint = [];
    window.addEventListener('beforeprint', () => {
      closedBeforePrint = [];
      document.querySelectorAll('details.collapsible').forEach((d) => {
        if (!d.open) {
          closedBeforePrint.push(d);
          d.open = true;
        }
      });
    });
    window.addEventListener('afterprint', () => {
      closedBeforePrint.forEach((d) => { d.open = false; });
      closedBeforePrint = [];
    });

    // Reveal initial hash target (for #qa-X, #sc-X, or deep-detail targets)
    if (window.location.hash) {
      setTimeout(() => revealTargetHash(window.location.hash), 80);
    }
  }

  // ==================== PWA & INSTALL UX ====================
  function setupPWA() {
    if ('serviceWorker' in navigator) {
      const swUrl = ROOT + '/service-worker.js';
      const swScope = ROOT + '/';
      navigator.serviceWorker.register(swUrl, { scope: swScope }).then((reg) => {
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              const toast = document.getElementById('swUpdateToast');
              const reloadBtn = document.getElementById('swReloadBtn');
              if (toast && reloadBtn) {
                toast.classList.add('open');
                reloadBtn.addEventListener('click', () => {
                  newWorker.postMessage({ type: 'SKIP_WAITING' });
                  window.location.reload();
                });
              }
            }
          });
        });
      }).catch(() => {
        // Silent fail on unsupported file:// origins
      });
    }

    const banner = document.getElementById('installBanner');
    if (!banner || isStandalone()) return;
    try {
      if (localStorage.getItem(INSTALL_DISMISSED_KEY) === '1') return;
    } catch (e) {}

    let deferredPrompt = null;
    const msgEl = document.getElementById('installMessage');
    const actBtn = document.getElementById('installActionBtn');
    const dismissBtn = document.getElementById('installDismissBtn');

    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        banner.classList.remove('visible');
        try { localStorage.setItem(INSTALL_DISMISSED_KEY, '1'); } catch (e) {}
      });
    }

    if (isIOSSafari()) {
      if (msgEl) {
        msgEl.innerHTML = '<strong>Install on iPhone / iPad:</strong> Tap the <strong>Share</strong> icon in Safari, then choose <strong>Add to Home Screen</strong> for full-screen offline reading.';
      }
      if (actBtn) actBtn.style.display = 'none';
      banner.classList.add('visible');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (msgEl) {
        msgEl.innerHTML = '<strong>Install Engineering Interview Academy:</strong> Add this portal to your home screen or desktop for instant offline study.';
      }
      if (actBtn) {
        actBtn.style.display = 'inline-flex';
        actBtn.onclick = async () => {
          if (!deferredPrompt) return;
          deferredPrompt.prompt();
          await deferredPrompt.userChoice;
          deferredPrompt = null;
          banner.classList.remove('visible');
        };
      }
      banner.classList.add('visible');
    });
  }

  // ==================== CLOUD SYNC UI ====================
  function updateSyncHeaderBadge(status, errMsg) {
    const sync = window.EIA_SYNC;
    const dot = document.getElementById('syncHeaderDot');
    const lbl = document.getElementById('syncHeaderLabel');
    if (!dot || !lbl || !sync) return;

    const session = sync.getSession();
    const cfg = sync.getConfig();
    dot.classList.remove('ok', 'pending', 'err');

    if (!cfg.configured || !session) {
      lbl.textContent = 'Sync';
      return;
    }
    if (status === 'error') {
      dot.classList.add('err');
      lbl.textContent = 'Sync Err';
    } else if (!navigator.onLine || status === 'offline' || sync.isPending()) {
      dot.classList.add('pending');
      lbl.textContent = navigator.onLine ? 'Syncing' : 'Offline';
    } else {
      dot.classList.add('ok');
      lbl.textContent = 'Synced';
    }
  }

  function renderSyncModalBody(feedback, isErr) {
    const body = document.getElementById('syncModalBody');
    const sync = window.EIA_SYNC;
    if (!body || !sync) return;

    const cfg = sync.getConfig();
    const session = sync.getSession();
    const lastSync = sync.getLastSync();
    const lastSyncText = lastSync ? new Date(lastSync).toLocaleString() : 'Never';

    let html = '';
    if (feedback) {
      html += '<div class="sync-msg show ' + (isErr ? 'err' : 'ok') + '">' + escapeHtml(feedback) + '</div>';
    }

    if (!cfg.configured) {
      html +=
        '<div style="font-size:13.5px;color:var(--text-secondary);line-height:1.55;">' +
          '<strong>Setup Required:</strong> Add your Supabase Project URL and Anon/Publishable Key in <code>assets/js/sync-config.js</code> (and run <code>supabase/schema.sql</code> in Supabase SQL Editor), or test it directly below:' +
        '</div>' +
        '<div class="sync-field"><label for="supaUrlInput">Supabase Project URL</label><input id="supaUrlInput" type="url" placeholder="https://xxxx.supabase.co" value="' + escapeHtml(cfg.url) + '" /></div>' +
        '<div class="sync-field"><label for="supaKeyInput">Supabase Anon / Publishable Key</label><input id="supaKeyInput" type="text" placeholder="eyJ... or sb_publishable_..." value="' + escapeHtml(cfg.anonKey) + '" /></div>' +
        '<button type="button" class="btn-primary" id="saveSupaCfgBtn">Save Supabase Config</button>';
    } else if (session && session.user) {
      html +=
        '<div style="background:var(--bg-app);border:1px solid var(--border-color);border-radius:var(--radius-sm);padding:12px 14px;font-size:13.5px;">' +
          '<div><strong>Signed in as:</strong> ' + escapeHtml(session.user.email || session.user.id) + '</div>' +
          '<div style="color:var(--text-muted);font-size:12.5px;margin-top:4px;">Status: ' + (navigator.onLine ? (sync.isPending() ? 'Pending sync' : 'Up to date') : 'Offline (changes queued)') + ' &bull; Last sync: ' + escapeHtml(lastSyncText) + '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn-primary" id="syncNowBtn">Sync Now</button>' +
          '<button type="button" class="btn-secondary" id="signOutBtn">Sign Out</button>' +
        '</div>';
    } else {
      html +=
        '<p style="margin:0;font-size:13.5px;color:var(--text-secondary);">Sign in with your account on each device to sync completed chapters, bookmarks, checklist items, and theme automatically.</p>' +
        '<div class="sync-field"><label for="syncEmail">Email</label><input id="syncEmail" type="email" autocomplete="email" placeholder="you@example.com" /></div>' +
        '<div class="sync-field"><label for="syncPassword">Password (optional if using Magic Link)</label><input id="syncPassword" type="password" autocomplete="current-password" placeholder="••••••••" /></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn-primary" id="signInBtn">Sign In</button>' +
          '<button type="button" class="btn-secondary" id="signUpBtn">Create Account</button>' +
          '<button type="button" class="btn-secondary" id="magicLinkBtn">Email Magic Link</button>' +
        '</div>';
    }

    html +=
      '<div style="border-top:1px solid var(--border-color);padding-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">' +
        '<span style="font-size:12.5px;color:var(--text-muted);">Clear all study progress on this device' + (session ? ' and cloud' : '') + ':</span>' +
        '<button type="button" class="btn-danger" id="modalResetBtn">Reset Progress</button>' +
      '</div>';

    body.innerHTML = html;

    const saveCfgBtn = document.getElementById('saveSupaCfgBtn');
    if (saveCfgBtn) {
      saveCfgBtn.addEventListener('click', () => {
        const u = document.getElementById('supaUrlInput').value;
        const k = document.getElementById('supaKeyInput').value;
        if (!u || !k) {
          renderSyncModalBody('Please enter both Project URL and Anon Key.', true);
          return;
        }
        sync.saveConfigOverride(u, k);
        renderSyncModalBody('Supabase config saved locally. Now sign in below!', false);
      });
    }

    const syncNowBtn = document.getElementById('syncNowBtn');
    if (syncNowBtn) {
      syncNowBtn.addEventListener('click', async () => {
        syncNowBtn.disabled = true;
        syncNowBtn.textContent = 'Syncing...';
        await sync.pullAndMerge(() => state, (merged) => {
          state = Object.assign(defaultState(), merged);
          saveState(true);
          refreshAllViews();
        });
        renderSyncModalBody('Sync complete!', false);
      });
    }

    const signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) {
      signOutBtn.addEventListener('click', async () => {
        await sync.signOut();
        updateSyncHeaderBadge();
        renderSyncModalBody('Signed out. Local progress remains on this device.', false);
      });
    }

    const signInBtn = document.getElementById('signInBtn');
    if (signInBtn) {
      signInBtn.addEventListener('click', async () => {
        const email = document.getElementById('syncEmail').value;
        const pw = document.getElementById('syncPassword').value;
        if (!email || !pw) return renderSyncModalBody('Enter both email and password to sign in.', true);
        try {
          signInBtn.disabled = true;
          await sync.signInWithPassword(email, pw);
          await sync.pullAndMerge(() => state, (merged) => {
            state = Object.assign(defaultState(), merged);
            saveState(true);
            refreshAllViews();
          });
          updateSyncHeaderBadge('synced');
          renderSyncModalBody('Signed in and synced!', false);
        } catch (err) {
          renderSyncModalBody(err.message || 'Sign in failed.', true);
        }
      });
    }

    const signUpBtn = document.getElementById('signUpBtn');
    if (signUpBtn) {
      signUpBtn.addEventListener('click', async () => {
        const email = document.getElementById('syncEmail').value;
        const pw = document.getElementById('syncPassword').value;
        if (!email || !pw) return renderSyncModalBody('Enter email and a password (6+ chars) to create an account.', true);
        try {
          signUpBtn.disabled = true;
          const res = await sync.signUp(email, pw);
          if (res && res.access_token) {
            await sync.pushNow(state);
            updateSyncHeaderBadge('synced');
            renderSyncModalBody('Account created and progress synced!', false);
          } else {
            renderSyncModalBody('Check your email to confirm your account, then sign in.', false);
          }
        } catch (err) {
          renderSyncModalBody(err.message || 'Sign up failed.', true);
        }
      });
    }

    const magicBtn = document.getElementById('magicLinkBtn');
    if (magicBtn) {
      magicBtn.addEventListener('click', async () => {
        const email = document.getElementById('syncEmail').value;
        if (!email) return renderSyncModalBody('Enter your email address for a Magic Link.', true);
        try {
          magicBtn.disabled = true;
          await sync.sendMagicLink(email);
          renderSyncModalBody('Magic link sent! Open it in this browser on your device to sign in.', false);
        } catch (err) {
          renderSyncModalBody(err.message || 'Could not send magic link.', true);
        }
      });
    }

    const modalResetBtn = document.getElementById('modalResetBtn');
    if (modalResetBtn) {
      modalResetBtn.addEventListener('click', () => {
        if (resetAllProgress()) {
          renderSyncModalBody('All progress has been reset.', false);
        }
      });
    }
  }

  function openSyncModal() {
    const modal = document.getElementById('syncModal');
    if (!modal) return;
    renderSyncModalBody();
    modal.classList.add('open');
  }

  async function setupSyncUI() {
    const sync = window.EIA_SYNC;
    const syncBtn = document.getElementById('syncBtn');
    const modal = document.getElementById('syncModal');
    const closeBtn = document.getElementById('closeSyncModal');

    if (syncBtn) syncBtn.addEventListener('click', openSyncModal);
    if (closeBtn && modal) closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });

    if (!sync) return;

    sync.onUpdate((status, msg) => {
      updateSyncHeaderBadge(status, msg);
      if (status === 'synced' && document.body.dataset.page === 'home') {
        renderHomepage();
      }
    });

    const fromMagicLink = await sync.handleAuthHashCallback();
    updateSyncHeaderBadge();

    if (sync.getSession() && sync.getConfig().configured && navigator.onLine) {
      await sync.pullAndMerge(() => state, (merged) => {
        state = Object.assign(defaultState(), merged);
        saveState(true);
        refreshAllViews();
      });
      if (fromMagicLink) {
        openSyncModal();
        renderSyncModalBody('Signed in via Magic Link and synced!', false);
      }
    }

    window.addEventListener('online', () => {
      updateSyncHeaderBadge();
      if (sync.getSession() && sync.getConfig().configured) {
        sync.pullAndMerge(() => state, (merged) => {
          state = Object.assign(defaultState(), merged);
          saveState(true);
          refreshAllViews();
        });
      }
    });
    window.addEventListener('offline', () => updateSyncHeaderBadge('offline'));
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener('DOMContentLoaded', () => {
    injectSharedChrome();
    prepareMermaidSources();
    applyTheme(state.theme, true);
    setupSearch();

    // Theme toggle
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => applyTheme(state.theme === 'dark' ? 'light' : 'dark'));
    }

    // Bookmarks drawer & global clicks
    const drawer = document.getElementById('bookmarksDrawer');
    const bmBtn = document.getElementById('bookmarksBtn');
    const closeBm = document.getElementById('closeBookmarks');
    if (bmBtn && drawer) {
      bmBtn.addEventListener('click', () => drawer.classList.toggle('open'));
    }
    if (closeBm && drawer) {
      closeBm.addEventListener('click', () => drawer.classList.remove('open'));
    }

    document.body.addEventListener('click', (e) => {
      const bmTarget = e.target.closest('[data-bm-key]');
      if (bmTarget) {
        toggleBookmark({
          key: bmTarget.dataset.bmKey,
          title: bmTarget.dataset.bmTitle || bmTarget.dataset.bmKey,
          meta: bmTarget.dataset.bmMeta || '',
          url: bmTarget.dataset.bmUrl || 'index.html'
        });
        return;
      }
      const rmTarget = e.target.closest('[data-remove-bm]');
      if (rmTarget) {
        toggleBookmark({ key: rmTarget.dataset.removeBm });
        return;
      }
      const img = e.target.closest('.diagram-img');
      if (img) {
        const lb = document.getElementById('imgLightbox');
        const lbImg = document.getElementById('imgLightboxTarget');
        if (lb && lbImg) {
          lbImg.src = img.src;
          lbImg.alt = img.alt;
          lb.classList.add('open');
        }
      }
    });

    const lb = document.getElementById('imgLightbox');
    if (lb) lb.addEventListener('click', () => lb.classList.remove('open'));

    // Scroll progress bar
    const scrollBar = document.getElementById('scrollProgress');
    if (scrollBar) {
      window.addEventListener('scroll', () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
        scrollBar.style.width = pct + '%';
      }, { passive: true });
    }

    // Page-specific hydration
    const pageType = document.body.dataset.page;
    if (pageType === 'home') renderHomepage();
    else if (pageType === 'topics') renderTopicsGrid('topicsCatalogGrid');
    else if (pageType === 'kafka-landing') renderKafkaLanding();
    else if (pageType === 'chapter') setupChapterPage();

    updateBookmarksUI();
    setupPWA();
    setupSyncUI();
  });
})();
