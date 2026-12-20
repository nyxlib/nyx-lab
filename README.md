[![][Build Status img]][Build Status]
[![][License img]][License]

<div>
    <a href="http://lpsc.in2p3.fr/" target="_blank">
        <img src="https://raw.githubusercontent.com/nyxlib/nyx-node/main/docs/img/logo_lpsc.svg" height="72"></a>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    <a href="http://www.in2p3.fr/" target="_blank">
        <img src="https://raw.githubusercontent.com/nyxlib/nyx-node/main/docs/img/logo_in2p3.svg" height="72"></a>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    <a href="http://www.univ-grenoble-alpes.fr/" target="_blank">
        <img src="https://raw.githubusercontent.com/nyxlib/nyx-node/main/docs/img/logo_uga.svg" height="72"></a>
</div>

Nyx Lab
=======

Nyx Lab is a Vue 3 application for monitoring and controlling astronomical hardware through the Nyx protocol,
backward-compatible with INDI. It runs in a browser, on desktop with Electron or Tauri, and on Android with Tauri.

It provides device controls, configurable dashboards, live charts and addon panels. Workspaces can be saved locally
or imported and exported as `.nyx` files.

Getting started
===============

1. Open **Config** and enter the MQTT broker's WebSocket URL and credentials.
2. Set the optional Nyx-Stream server URL if needed, then click **Persist changes**.
3. Return to the control panel and connect to browse devices and dashboards.

Development
===========

Requires Node.js 22.12+ and npm. For the local `file:../nyx-vue` dependency, clone
[vue-nyx](https://github.com/nyxlib/nyx-vue) alongside this repository first.

```bash
npm --prefix ../nyx-vue install
npm install
npm run app-dev
```

The development server runs at `http://localhost:1234/`.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check code style |
| `npm run app-prod` | Build the web application in `dist/` |
| `npm run electron-start` | Build and launch Electron |
| `npm run electron-linux` / `electron-macos` / `electron-windows` | Package Electron |
| `npm run tauri-prod` / `tauri-android` | Build Tauri for desktop / Android |

Tauri builds also require Rust and the target platform's SDKs. To regenerate `src/assets/icons.json`, run `node get-icons.js`.

Code conventions
----------------

Use four-space indentation and keep the existing section separators. Order declarations as constants, variables,
computed values, functions, watchers, then initialization. Use `<script>` for shared constants and stateless helpers;
keep reactive state, DOM references and component instances in `<script setup>`. Register watchers after their
callbacks are defined, and after resource creation when they depend on it.

Downloading Nyx Lab
===================

The latest build can be downloaded [here](https://nyxlib.org/installing).

On Linux, AppImage builds require FUSE:

```bash
sudo dnf install fuse-libs
# or
sudo apt-get install libfuse2
# or
sudo apt-get install libfuse2t64
```

For Android, in `./src-tauri/gen/android/app/src/main/AndroidManifest.xml`, add:

```xml
<uses-permission android:name="android.permission.INTERNET" />

<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />

<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />

<uses-feature android:name="android.hardware.gps" android:required="true" />
```

and set:

```xml
<application android:usesCleartextTraffic="true" ...>...</application>
```

# Developer

* [Jérôme ODIER](https://annuaire.in2p3.fr/4121-4467/jerome-odier) ([CNRS/LPSC](http://lpsc.in2p3.fr/))

# A bit of classical culture

In Greek mythology, Nyx is the goddess and personification of the night. She is one of the primordial deities, born
from Chaos at the dawn of creation.

Mysterious and powerful, Nyx dwells in the deepest shadows of the cosmos, from where she gives birth to many other
divine figures, including Hypnos (Sleep) and Thanatos (Death).

<div style="text-align: center;">
    <img src="https://raw.githubusercontent.com/nyxlib/nyx-node/refs/heads/main/docs/img/nyx.png" style="width: 600px;" />
</div>

[Build Status]:https://github.com/nyxlib/nyx-lab/actions/workflows/deploy.yml
[Build Status img]:https://github.com/nyxlib/nyx-lab/actions/workflows/deploy.yml/badge.svg

[License]:https://www.gnu.org/licenses/gpl-3.0.txt
[License img]:https://img.shields.io/badge/License-GPL_3.0_or_later-blue.svg
