# Engineering Interview Academy

**Learn. Understand. Crack Interviews.**

A personal, mobile-friendly, offline-capable Progressive Web App (PWA) for senior and staff backend engineering interview preparation, built as a pure static site ready for GitHub Pages.

---

## 1. Project Overview

Engineering Interview Academy organizes deep technical study guides into a clean three-level reading experience:

1. **Homepage (`index.html`)** — Resume where you left off, track overall mastery, jump to bookmarked sections, browse recently visited chapters, and explore available and upcoming topics.
2. **Topic Landing Pages (`topics/kafka/index.html`)** — Module-grouped curriculum overview with reading times, chapter completion status, and progress percentage.
3. **Chapter Reading Pages (`topics/kafka/chapter-01.html` – `chapter-14.html`)** — Distraction-free single-chapter reading view with inline Table of Contents, collapsible deep dives/Q&As, diagrams, image lightbox zoom, Quick Revision mode, Prev/Next navigation, and mobile thumb bar.

### Included Study Guide: Apache Kafka (3.x / 4.x)
- **14 Chapters** grouped into Foundations, Producers/Consumers & Reliability, Internals & Production, and System Design & Interviews
- **68 Interview Q&As** filterable by Fundamental, Intermediate, and Advanced levels
- **5 End-to-End System Design Scenarios**
- **7 Architecture Diagrams** (`topics/kafka/images/*.jpg`) + **4 Mermaid Sequence/Flow Diagrams**
- **Glossary** (`topics/kafka/glossary.html`) & **Interactive 12-Point Readiness Checklist** (`topics/kafka/self-assessment.html`)

---

## 2. Folder Structure

```text
engineering-interview-academy/
├── index.html                        # Level 1: Portal Homepage
├── offline.html                      # PWA offline fallback page
├── manifest.json                     # Web App Manifest (relative subpath-safe)
├── service-worker.js                 # Network-First HTML + SWR assets + versioned cache
├── .nojekyll                         # Prevents Jekyll processing on GitHub Pages
├── .github/
│   └── workflows/
│       └── deploy.yml                # GitHub Actions Pages deployment workflow
├── assets/
│   ├── css/
│   │   └── app.css                   # Shared responsive design system (light/dark/iOS)
│   ├── js/
│   │   ├── catalog.js                # Topics, modules & chapters registry
│   │   ├── search-data.js            # Pre-indexed global search dataset
│   │   └── app.js                    # Shared header, search, bookmarks, progress, PWA
│   └── icons/
│       ├── apple-touch-icon.png      # 180x180 iOS Home Screen icon
│       ├── favicon-32.png
│       ├── favicon.svg
│       ├── icon-192.png
│       ├── icon-512.png
│       ├── icon-maskable-192.png
│       └── icon-maskable-512.png
└── topics/
    ├── index.html                    # Curriculum catalog
    └── kafka/
        ├── index.html                # Level 2: Kafka Topic Landing Page
        ├── chapter-01.html ... chapter-14.html
        ├── glossary.html
        ├── self-assessment.html
        └── images/                   # 7 local architecture diagram JPEGs
```

---

## 3. How to Run Locally

Service workers and `manifest.json` require HTTP(S) rather than `file://`. Run any local static server from inside `engineering-interview-academy/`:

```bash
cd engineering-interview-academy
python3 -m http.server 8080
```

Then open: `http://localhost:8080/`

To test GitHub Pages subpath behavior locally (simulating `https://<user>.github.io/engineering-interview-academy/`), start the server from the parent directory instead:

```bash
cd ..
python3 -m http.server 8080
```

Then open: `http://localhost:8080/engineering-interview-academy/`

---

## 4. How to Create a GitHub Repository

1. Sign in to GitHub and create a new repository (for example, `engineering-interview-academy`).
2. Leave it empty (do not initialize with a README or `.gitignore` on GitHub so you can push cleanly).

---

## 5. How to Push the Project

Run these commands inside the `engineering-interview-academy/` directory:

```bash
cd engineering-interview-academy
git init
git branch -M main
git add .
git commit -m "Initial release: Engineering Interview Academy PWA"
git remote add origin https://github.com/<your-username>/engineering-interview-academy.git
git push -u origin main
```

---

## 6. How to Enable GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings** → **Pages**.
3. Under **Build and deployment** → **Source**, select **GitHub Actions**.

---

## 7. How to Configure the Deployment Source

This repository includes `.github/workflows/deploy.yml`, which triggers automatically on every push to `main` (and can also be triggered manually via **Actions** → **Run workflow**).

- **Alternative (Branch-based deployment):** If you prefer not to use GitHub Actions, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and save.
- All paths in `manifest.json`, `service-worker.js`, HTML pages, and `assets/js/app.js` are relative to the deployment root (`./`, `../`, `../../`), so the app works identically at `https://<username>.github.io/<repo>/` and on custom domains.

---

## 8. How to Verify the Deployed PWA

After GitHub Pages finishes deploying:

1. **Desktop Chrome / Edge:**
   - Open your GitHub Pages URL.
   - Open **DevTools → Application → Manifest** and verify `Engineering Interview Academy`, icons, and `start_url` load with zero errors.
   - Open **DevTools → Application → Service Workers** and verify `service-worker.js` is `activated and is running` with scope matching your repository path.
   - Toggle **Network → Offline**, reload a chapter, and verify cached chapters and diagrams still render cleanly; navigate to an uncached/non-existent page to confirm `offline.html` appears.
   - Click the install icon in the address bar (or the in-app **Install App** banner) to install it as a standalone desktop app.
2. **iPhone / iPad (Safari):**
   - Open the HTTPS GitHub Pages URL in Safari.
   - Tap the **Share** button → **Add to Home Screen**.
   - Launch from the Home Screen icon and verify it opens full-screen without Safari's address bar.
   - Enable Airplane Mode and confirm chapters, images, progress, and bookmarks continue working offline.

---

## 9. How to Update the Website After Adding Chapters

When adding new study guides or chapters:

1. Add the topic/chapter entry to `assets/js/catalog.js`.
2. Add searchable headings/excerpts to `assets/js/search-data.js`.
3. Add new HTML/image paths to `PRECACHE_PATHS` in `service-worker.js`.
4. **Bump `CACHE_VERSION`** in `service-worker.js` (e.g., `'v1.0.0'` → `'v1.0.1'`) so existing clients download the updated cache and delete older `eia-*` caches.
5. Commit and push to `main`.

---

## 10. Cross-Device Sync with Supabase (Optional)

By default, progress is stored locally in `localStorage` (`eia_state_v1`). To sync completed chapters, bookmarks, checklist items, and theme across Desktop, iPad, and iPhone:

1. **Create the table & RLS policies:** Open your Supabase Dashboard → **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it.
2. **Verify Auth settings:** In **Authentication → URL Configuration**, add your GitHub Pages URL (`https://<your-username>.github.io/<repo>/`) to **Redirect URLs** (needed if you use Magic Link login or email confirmation).
3. **Add your public project config:** Edit `assets/js/sync-config.js` and fill in your **Project URL** (`https://<project-ref>.supabase.co`) and **Anon / Publishable Key**. *(Never put your `service_role` key in client files.)*
4. **Push & Sign In:** Push to GitHub, click **Sync** in the top header on each device, and sign in with the same email/password (or Magic Link). Offline edits queue automatically and merge when back online.

---

## 11. Troubleshooting Service Worker & Caching Issues

- **Updates not appearing immediately:** HTML pages use a *Network-First* strategy, while CSS/JS/images use *Stale-While-Revalidate*. When `CACHE_VERSION` changes in `service-worker.js`, an in-app toast (*"Study guide update ready — Refresh"*) appears on the next visit. Reload once (or twice after SW activation) to load the latest bundle.
- **Hard reset during local testing:** Open **DevTools → Application → Storage → Clear site data** (or unregister the Service Worker and reload).
- **iOS Safari PWA Limitations to Know:**
  - **Pinch-to-zoom override:** Modern iOS Safari (iOS 10+) ignores `user-scalable=no` / `maximum-scale=1` for accessibility reasons, so users can still pinch-zoom if desired. The UI is sized (`16px` base font, `16px` search inputs, responsive containers) so zoom is never needed for normal reading or typing.
  - **No `beforeinstallprompt` event:** iOS Safari does not support programmatic install prompts; installation must be triggered manually via **Share → Add to Home Screen**, which the app explains unobtrusively when opened in mobile Safari outside standalone mode.
  - **Storage eviction & cache limits:** Safari may purge offline Service Worker caches or `localStorage` if a PWA is unused for an extended period (~7 days in browser tabs, more persistent when added to Home Screen). Re-opening online automatically re-caches the guide.
  - **Standalone external links:** External documentation links (`target="_blank"`) open in Safari View Controller / Safari rather than replacing your study position inside the standalone app.
