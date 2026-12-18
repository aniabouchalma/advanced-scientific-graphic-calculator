# Installation and offline storage

## Serve the production build

Run `npm ci`, `npm run build` and `npm run preview`. Use the printed localhost URL. Vite development mode skips worker registration. Opening index.html from a file manager will not install the app.

For hosting, upload the entire dist directory to a static HTTPS host. Serve it at a directory URL ending with a slash, including when using a project subpath. Serve the manifest as application/manifest+json and the worker as JavaScript. Avoid rewriting missing assets to HTML.

For Vercel, import this repository, keep the repository root as the project root and use Node.js 22.12+ or 24. The checked-in configuration runs the production build and publishes dist. Automatic deployments require repository access for the hosting account.

## Install and verify

1. Open the HTTPS site while online. Wait for installation of the service worker and check the manifest, both PNG icons and the worker in browser developer tools.
2. In Chromium, choose the install action if offered. On iPhone or iPad, use Safari, Share, Add to Home Screen. On unsupported browsers use a normal bookmark.
3. Reload once, disable the network and reopen the same URL. Check calculations and plots. Restore connectivity for updates.

## Two different storage mechanisms

- Cache Storage holds the static app shell. Each build includes a file list and a content hash. The worker reads same-scope GET requests from that cache and sends misses to the network. It does not cache arbitrary remote responses.
- The localStorage key `lulu-v1` holds saved user state. History and formulas stay on this browser profile. Anyone using the same profile can see them. The clock menu clears history, MC clears memory, and clearing site data resets everything, including offline files.

The browser can evict stored data. Private browsing and strict storage settings can limit persistence. A failed precache leaves an existing working version available. To pick up an update, load online, close all open Lulu tabs and installed windows, then reopen. Activation removes old Lulu caches for this scope only.
