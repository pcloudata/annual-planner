# Annual Planner

A calm, local-first, multi-year personal planner designed for GitHub Pages and standalone Mac Dock use. No accounts, no backend, no database, and no Apple Developer account required—your data stays on your machine.

## Install on Mac (Safari Add to Dock)

1. Open your GitHub Pages URL (`https://<your-username>.github.io/annual-planner/`) in **Safari** (macOS Sonoma 14 or later).
2. Choose **File → Add to Dock** (or click **Share → Add to Dock**).
3. Name it **Annual Planner** and click **Add**. It opens as a standalone app from your Dock or Spotlight.

> **Chrome / Edge / Arc users:** Use the browser's **Install App** option from the address bar or menu.

## First-Time Setup & Multi-Year Calendars

- **Set up profile:** On first launch, enter your name, pick a calendar year, and optionally set a **Word of the year**. You can reopen **Set up profile** anytime to update these details.
- **Defaults to the current year:** Every launch opens the current calendar year automatically.
- **Switch calendars:** Use the **Calendar** dropdown in the header to move between years (for example, `2026`, `2027`, or `2028`) while keeping goals and words scoped to each year.

## Local Storage & Backup Safety Net

Because there is no cloud backend, everything is stored locally in your browser/Web App storage on your Mac:

- **Persistent storage request:** The app asks the browser for persistent storage on startup to reduce automatic eviction under disk pressure.
- **14-day backup reminder:** After you save meaningful planner data, a quiet banner on **Today** reminds you every 14 days to export a JSON copy (with a **Remind me later** snooze option).
- **Export JSON:** Click **Export JSON** anytime to download `annual-planner-backup-YYYY-MM-DD.json` (save it to iCloud Drive, an external drive, or `Documents` for off-device safety).
- **Restore from JSON:** Open **Set up profile → Restore from JSON backup** to load a previous backup file on a new Mac or after clearing site data.

## Repository Files

```text
annual-planner/
├── index.html      # Complete app (UI, styles, JS, local storage + backup safety net)
├── manifest.json   # PWA metadata ("Annual Planner")
├── sw.js           # Optional offline shell cache
├── icon.svg        # 512×512 source icon
├── icon.png        # 512×512 PNG Dock / Home Screen icon
├── README.md       # This guide
└── .nojekyll       # Prevents Jekyll processing on GitHub Pages