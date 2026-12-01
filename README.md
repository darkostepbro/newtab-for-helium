# Newtab for Helium

Lightweight minimalist new tab page for **Helium Browser**. Free to use for community and Helium users.

- **Author**: Darkostepbro
- **Version**: `1.2.0`
- **Manifest**: Chromium Extension (Manifest V3)

---

## Preview

<!-- Video preview placeholder: drag and drop your .mp4 video directly into the GitHub README editor to replace this image line. -->
![Newtab for Helium - Video Preview Placeholder](docs/preview-dummy.png)

---

## Installation in Helium Browser

1. **Download the repository**
   Clone with Git or click **Code > Download ZIP** on GitHub and extract the folder:
   ```bash
   git clone https://github.com/darkostepbro/newtab-for-helium.git
   ```
2. **Open the Extensions page**
   Open Helium Browser and navigate to `chrome://extensions` (or `helium://extensions`) in the address bar.
3. **Enable Developer mode**
   Turn on the **Developer mode** toggle in the top-right corner.
4. **Load the extension**
   Click **Load unpacked**, then select the root `newtab-for-helium` folder (the folder containing `manifest.json`).
5. **Open a New Tab**
   Press `Ctrl + T` (`Cmd + T` on macOS) to start using **Newtab for Helium**.

---

## Features

- **Glass UI, Dark & Light Themes**: Full Glass mode with smoked dark or frost light tint, plus customizable blur, opacity, saturation, and border controls.
- **Typography Options**: Switch between `Geist Sans`, `Poppins`, `SF Pro Display`, `Montserrat`, and `Mona Sans`.
- **Realtime Clock & Date**: Displays local time, formatted date, and detected timezone with `24h`/`12h`, seconds, and size controls.
- **Search Bar & Context Menu**: Supports Google, DuckDuckGo, Bing, Brave Search, YouTube, GitHub, and custom search URLs (`%s`), paired with a glass right-click context menu and inline search engine switcher.
- **Clean Universal Defaults & Browser Sync**: Ships without hardcoded websites or personal bookmark presets. Automatically syncs bookmarks from your Helium browser on first launch (`chrome.bookmarks`) or lets you add and organize your own websites and bookmarks freely.
- **Floating Bookmarks & Website Shortcuts**: Auto favicon detection, dedicated app icons when adding common web apps, custom icon gap/padding/radius controls, and `0.55s` delayed hover labels when labels are hidden.
- **Wallpapers**: 5 built-in offline SVGs, curated online Unsplash collections across 5 categories, custom image URLs, and local image upload stored in IndexedDB.
- **Auto Locale / Bilingual Settings (`ID | EN`) & `.helium.json` Backup**: Automatically matches Indonesian (`id`) or English (`en`) from your browser locale with instant switching in General settings, export/import `.helium.json` backups, and one-click app cache clearing.

---

## Replace Dummy Preview

To replace the placeholder above with your video demo:
1. Open [README.md](README.md) in the GitHub web editor (`Edit this file`).
2. Delete the `![Newtab for Helium - Video Preview Placeholder](docs/preview-dummy.png)` line.
3. Drag and drop your `.mp4` or `.webm` screen recording directly into the GitHub editor.
4. Optionally remove `docs/preview-dummy.png` once your video is uploaded.
