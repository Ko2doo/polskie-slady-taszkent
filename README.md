# Polskie Ślady Taszkent

![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E=24-brightgreen)
![Svelte](https://img.shields.io/badge/Svelte-5.57-orange)
![Capacitor](https://img.shields.io/badge/Capacitor-8-blue)
![MapLibre](https://img.shields.io/badge/MapLibre%20GL-6.x-3b82f6)
![Made with Svelte](https://img.shields.io/badge/Made%20with-Svelte-ff3e00)
![HybridApp](https://img.shields.io/badge/Hybrid%20App-Capacitor-119eff)

An offline-friendly hybrid mobile application and web SPA dedicated to
the history of Poles in Uzbekistan.

The app helps users discover historical places connected with Poles who
lived in the region and left a meaningful mark on its history. It
includes a reference guide and offline GPS navigation that allows users
to explore these locations even without an internet connection.

The idea for this project was inspired by a cultural event organized in
2025 by Agnieszka Mikulec, where participants received printed route
maps highlighting historical places connected with Polish heritage. This
application is a digital continuation of that initiative.

## Download

The app is now released and available on both platforms:

- 🤖 **Google Play:** https://play.google.com/store/apps/details?id=com.github.polskiesladytaszkent
- 🍎 **App Store:** https://apps.apple.com/us/app/id6782352124

> **Note:** The iOS release is currently available in all countries **except** those in the European Union. This limitation is being worked on.

> UPD:2026-07-17 - All Country available now!

## Features

- 📚 Reference guide about Polish historical figures and places
- 🗺 Offline map with GPS navigation
- 📍 Historical routes across Tashkent
- 📌 Your own markers on the map — title, description, photos
- 🔄 Export and import of your markers — move them to another device or share them
- 🌍 Multilingual interface
- 📱 Works offline without internet connection

## What's new in v1.3.0

**Polish burials of Uzbekistan** (since v1.3.0-rc.2)

- The handbook has a new category, "Burials": 17 Polish burial sites across Uzbekistan
  (Tashkent, Kashkadarya, Navoi and Fergana regions). They are not on the map; an article
  shows the coordinates, and a tap copies them to the clipboard.

**Under the hood**

- Migrated to Capacitor 9 (Android and iOS); Android release builds are now shrunk with R8.
- The map style is rebuilt when the app language changes.

## What was new in v1.2.0

**Custom markers** (since v1.2.0-rc.1)

- Turn on the edit mode on the map and tap a free spot to add a marker: title,
  description (up to 10,000 characters) and up to 4 photos from the camera or gallery.
  Tap your marker to view, edit or delete it; photos open in a slider and a fullscreen
  viewer with zoom.
- A marker filter on the map: all markers, only yours, or only the historical places.
- Markers are stored on the device only, in two alternating files, so an app crash in the
  middle of a save never loses what was saved before.

**Export and import** (Settings → My markers)

- **Export** writes your markers into one file and opens the system share sheet — send it
  to a messenger, e-mail or cloud drive, or save it to the phone.
- **Import** reads such a file on any device with the app. Before anything is saved the app
  shows how many markers would be added and updated; the same marker is recognized by its
  id, the newer version wins, and nothing already on the device is ever deleted.
- The file carries titles, descriptions and coordinates — **not photos**. It is
  checksummed and validated on import; a damaged or foreign file is refused with a reason.

**Faster map screen**

- The map screen was refactored into small modules (session, points, navigation, GPS)
  with a cancellable start: leaving the screen mid-load releases everything cleanly.
- Faster start: offline tiles load while the map style is being built, your markers appear
  on the map at once and their cover photos follow as they load.

## Technologies

This project is a hybrid cross-platform SPA built with modern web
technologies.

Core technologies used in the project:

- **JavaScript**
- **Svelte** -- user interface framework
- **Capacitor** -- hybrid mobile runtime
- **Vite** -- development and build tooling
- **Tailwind CSS** -- styling
- **MapLibre GL** -- map rendering
- **PMTiles + Protomaps** -- offline vector map tiles
- **i18next** -- internationalization

## Documentation

Developer documentation — what each module does, what it's connected to and how to use it,
with real examples — lives in [`docs/`](docs/): [Русский](docs/ru/00-README.md) (primary) and
[English](docs/en/00-README.md). It's written for people working on the code by hand; you don't
need an AI agent to use it.

## How this project is developed

Since **v1.2.0-rc.1** the repository carries an **agent harness**: `CLAUDE.md` plus the
`harness/` and `.claude/rules/` folders describe the architecture, the rules of the code base (state, styling,
i18n, performance, dependencies), the testing and non-regression rules and the git
workflow — written for an AI coding agent as much as for a human contributor. Together with
it came a full test suite and **strict pull-request rules**: `master` only changes through a
PR from `features`, and every PR must pass CI (the whole suite and a clean build).
See [CONTRIBUTING.md](CONTRIBUTING.md) for the rules and the release flow.

From that release on, new features — and most changes after them — are written mainly
through **harness engineering**: an AI agent (Claude Code) works inside these rules, and the
maintainer reviews every diff, tests it on devices, commits and releases. There are two
reasons for this: the maintainer has little free time for the project, and it is a
deliberate experiment with a new way of programming — AI-assisted, agent-driven development,
where the human's job shifts toward defining the rules, the architecture and the checks, and
reviewing the result.

What doesn't change: every change still has to keep the whole test suite green and the build
clean, and nothing reaches the app stores without a human review.

---

# Installation

### Requirements

- **Node.js v24 or later**
- **npm v11 or later**
- **Java Runtime:** `java-21-openjdk`
- **Android SDK** (for Android builds)

Using **NVM** to manage Node versions is recommended:
https://github.com/nvm-sh/nvm

### Install dependencies

```bash
npm install
```

---

# Development

Start the development server:

```bash
npm run dev
```

The application will be available at:

-> Local: http://localhost:5173/
-> Network: http://192.168.1.10:5173/

Preview the production build locally:

```bash
npm run preview
```

---

# Build

Build the web application:

```bash
npm run build
```

Sync web assets with the Android project:

```bash
npm run build:sync:android
```

Copy web assets to the Android project:

```bash
npm run build:copy:android
```

Build Android debug APK:

```bash
npm run build:debugApp:android
```

Run the full Android build pipeline:

```bash
npm run build:all
```

---

# Recommended IDE Setup

[VS Code](https://code.visualstudio.com/)

- [Svelte Extension](https://marketplace.visualstudio.com/items?itemName=svelte.svelte-vscode)
- [Gradle for Java](https://marketplace.visualstudio.com/items?itemName=vscjava.vscode-gradle)
- [Language Support for Java by Red Hat](https://marketplace.visualstudio.com/items?itemName=redhat.java)

For a more comfortable development experience, check recommended
extensions in:

**VS Code>Extensions>Recommended**

---

# Recommended Runtime Setup

- **Node.js v24 or later**
  (Using [NVM](https://github.com/nvm-sh/nvm) is recommended)

- **Java Runtime Environment:**
  `java-21-openjdk` (required for Android builds)

---

# Why include `.vscode/extensions.json`?

This file allows VS Code to automatically recommend useful extensions
when the project is opened.

While many projects only list extensions in the README, using
`.vscode/extensions.json` enables VS Code to prompt developers to
install the recommended extensions directly.

---

# Maintainers

| Name            | Role                   | Contact                                                     |
| --------------- | ---------------------- | ----------------------------------------------------------- |
| Eduard Elenskii | iOS support & releases | [eduardelenskii@gmail.com](mailto:eduardelenskii@gmail.com) |

---

# Open Source

This project is open source and released under the **MIT License**.

Contributions, ideas, and improvements are welcome.

---

# Map Data Attribution

Map data © OpenStreetMap contributors
Map rendering powered by MapLibre GL
Offline tiles generated using Protomaps and PMTiles
