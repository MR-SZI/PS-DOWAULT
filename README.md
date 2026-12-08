# PS DOWAULT
![PS DOWAULT Preview](./IMG_20261208_221828_046.jpg)
**Version:** 0.0.5  
**Created by:** MR-SZI

A minimal dark browser-interface prototype with an electric-blue accent.

## Included in 0.0.5
- Minimal DW monogram branding
- Browser home screen and address/search field
- Quick links and basic navigation preview
- Downloads and Files placeholder sections
- Settings page with HTTP/HTTPS and SOCKS5 proxy configuration UI
- Local saving of proxy preferences
- Clickable `CREATED BY MR-SZI` footer opening the in-app Projects view
- Version label

## Important technical limitations
This package is a **web UI prototype**, not a native PS5 application and not a complete browser engine.

- Website navigation opens links externally; full page rendering requires a compatible native browser engine.
- Proxy settings are currently UI-only. The Connect button changes a simulated status and does **not** route network traffic through a proxy.
- No native downloads, USB/file-system access, archive extraction, or PS5 controller integration is implemented.
- No FFPKG/PKG is produced by this project.

## Run locally
Open `index.html` in a modern browser.

## Upload to GitHub
Upload the contents of this folder to the `PS-DOWAULT` repository. Do not upload only the ZIP if you want GitHub to display the source files directly.
## Roadmap

### ✅ Done (v0.0.5)
- [x] Minimal dark UI with electric-blue accent
- [x] Browser home screen and search field
- [x] Quick links and basic navigation preview
- [x] Proxy settings UI (simulated, saved locally)
- [x] Projects view and version label

### 🚧 In Progress
- [ ] Navigation history
- [ ] Fullscreen mode
- [ ] PS5 controller UI simulation

### 📋 Planned
- [ ] Real proxy routing (network layer)
- [ ] Download manager (requires native access)
- [ ] Video playback support
- [ ] File manager with USB/storage access

### ⚠️ Not Implemented Yet
- [ ] Native browser engine (full page rendering)
- [ ] Installable PS5 package (FFPKG/PKG)
- [ ] PS5 controller integration
### online demo : https://mr-szi.github.io/PS-DOWAULT/
