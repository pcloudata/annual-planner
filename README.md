# Annual Planner

A calm, local-first, multi-year personal planner designed for GitHub Pages and standalone Mac Dock use. Finish what you plan for the day and your garden grows. No accounts, no backend, no database, and no Apple Developer account required—your data stays on your machine.

## Install on Mac (Safari Add to Dock)

1. Open your GitHub Pages URL (`https://<your-username>.github.io/annual-planner/`) in **Safari** (macOS Sonoma 14 or later).
2. Choose **File → Add to Dock** (or click **Share → Add to Dock**).
3. Name it **Annual Planner** and click **Add**. It opens as a standalone app from your Dock or Spotlight.

> **Chrome / Edge / Arc users:** Use the browser's **Install App** option from the address bar or menu.

## What's Inside

- **Today:** A top priority, to-dos, habits, a note, mood and water for each day. Use the arrows to look back or plan ahead.
- **The garden:** Your priority, to-dos and habits make flowers bloom as you finish them. Finish everything and the day is a **full bloom**, which adds a small flower to the hill for the rest of that month.
- **Garden light:** The scene and colors follow the time of day, or pick Dawn, Day, Sunset or Night yourself.
- **Calendar:** Switch between **Month** and **Year**. In Month, pick a day to see or add its to-dos, and add important dates like birthdays, once or every year. Year shows all twelve months with your full blooms, active days and goals reached.
- **Goals:** Goals for each year, broken into small steps, plus your **Word of the year**.
- **Habits:** Tick off the last 7 days, choose which days a habit repeats on, and see this month's count. Removing a habit keeps its history on earlier days.
- **Health:** Log sleep, movement, mood and water for each day, and see the last 7 days at a glance. Mood and water are the same entries as on **Today**.
- **Reset:** At the end of a month, look back at your full blooms and things done, then write what went well, what you want to drop, and what matters most next month. A note on **Today** reminds you during the last three days of the month and the first three of the next.
- **Setup:** Your name, which day the week starts on, and backups.

### Multiple years

Goals and words are kept separately for each year. Use the **Year** dropdown on **Goals** to switch (for example, `2026`, `2027`, or `2028`). Every launch starts on the current calendar year.

## Local Storage & Backup Safety Net

Because there is no cloud backend, everything is stored locally in your browser/Web App storage on your Mac:

- **Persistent storage request:** The app asks the browser for persistent storage on startup to reduce automatic eviction under disk pressure.
- **14-day backup reminder:** After you save meaningful planner data, a quiet banner on **Today** reminds you every 14 days to save a backup (**Remind me later** hides it for 3 days).
- **Save a backup:** Click **Setup → Save a backup** anytime to download `annual-planner-backup-YYYY-MM-DD.json` (save it to iCloud Drive, an external drive, or `Documents` for off-device safety).
- **Open a backup:** Click **Setup → Open a backup** to load a backup file on a new device or after clearing site data. It replaces what's in the planner on that device.
- **Nothing is shared:** The fonts are bundled, so the app contacts only the site hosting it, and your planner data is never sent anywhere.

## Repository Files

```text
annual-planner/
├── index.html      # Complete app (UI, styles, JS, local storage + backup safety net)
├── manifest.json   # PWA metadata ("Annual Planner")
├── sw.js           # Loads the latest version online, saved copy offline
├── icon.svg        # Source drawing for the two icons below
├── icon.png        # Icon with rounded corners (Windows, browser tabs)
├── icon-full.png   # Full-square icon (Mac Dock, phones round it themselves)
├── fonts/          # Fraunces and Manrope, with their SIL Open Font Licenses
├── README.md       # This guide
└── .nojekyll       # Prevents Jekyll processing on GitHub Pages
```
