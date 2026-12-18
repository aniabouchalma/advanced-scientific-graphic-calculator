# File-by-file map

Start with the HTML entry point, then follow the imports in the React shell. Each path below links to its source.

## Application

| File | Responsibility and editing notes |
| --- | --- |
| [index.html](../index.html) | Defines the viewport, theme color, manifest and root element. The module script starts React. |
| [src/main.jsx](../src/main.jsx) | Mounts the provider and app, registers the production worker, handles installation, connectivity, mobile tabs and the shared dialog for history, help and tools. |
| [src/state.jsx](../src/state.jsx) | Creates the persistent Zustand store. Preferences derives both contexts from the store and updates the document language, direction and theme. Add persistent keys to defaults. |
| [src/words.js](../src/words.js) | Builds a dictionary from one row per key in English, French and Arabic. Keep the four columns in order and avoid literal vertical bars in translations. |
| [src/Keypad.jsx](../src/Keypad.jsx) | Maps visible keys to expression tokens. Preserves selection when inserting, previews the expression, handles memory and sends formulas to the graph. |
| [src/math.js](../src/math.js) | Compiles expressions into evaluators. Also provides formatting, numerical analysis, descriptive statistics and the quadratic solver. Pure functions work without React. |
| [src/Graph.jsx](../src/Graph.jsx) | Owns curve editing, zoom, pointer capture, trace, analysis and PNG export. A resize observer redraws the canvas after layout changes. |
| [src/draw.js](../src/draw.js) | Converts graph coordinates to pixels, draws the adaptive grid, samples each visible function and places trace markers. Edit the palette here. |
| [src/Tools.jsx](../src/Tools.jsx) | Provides the Σ dialog’s coefficient inputs, data set and value table. Keeps temporary fields local to the component. |
| [src/style.css](../src/style.css) | Defines rose and plum color tokens, focus states, panel layouts and mobile breakpoints. At 820 CSS pixels and below, tabs replace the two-column layout. |

## Build and offline files

| File | Responsibility |
| --- | --- |
| [package.json](../package.json) | Declares npm scripts, runtime packages and development dependencies. Private prevents accidental npm publication. The source is MIT licensed. |
| [package-lock.json](../package-lock.json) | Records the resolved versions and integrity checks for npm ci. Regenerate with npm when dependencies change. |
| [public/lulu.svg](../public/lulu.svg) | Original cat and bow vector used in the header, favicon and generated app icons. |
| [public/manifest.webmanifest](../public/manifest.webmanifest) | Provides the installed name, relative start URL, scope, standalone mode and PNG sizes. |
| [offline.js](../offline.js) | Node build step after Vite. Renders PNGs from the SVG, enumerates output files and hashes their paths, contents and worker source. |
| [worker.js](../worker.js) | Service worker template. The build prepends files and version. Install fills the cache, activation removes old scoped caches and fetch serves cached assets. |
| [vercel.json](../vercel.json) | Selects Vite, the production build command and output folder. Requests revalidation of the worker script. |
| [tests/math.test.js](../tests/math.test.js) | Uses Node’s test runner for precedence, functions, malformed input, numerical analysis, statistics and quadratics. |
| [.gitignore](../.gitignore) | Keeps dependencies, generated files, local settings and logs out of version control. |
| [LICENSE](../LICENSE) | Contains the MIT grant and copyright notice. Retain the notice when redistributing the software. |

## Reading material

- [README.md](../README.md) introduces Lulu and the development commands.
- [guide.md](guide.md) contains three language guides and an expression reference.
- [files.md](files.md) is this map.
- [architecture.md](architecture.md) follows a calculation through the app and explains numerical limits.
- [pwa.md](pwa.md) covers hosting, installation, updates and storage.
- [testing.md](testing.md) gives repeatable checks and a contribution checklist.

Generated files under dist include the HTML entry, bundled JS and CSS, the copied public assets, two PNG icons and the assembled sw.js. Edit their sources and rebuild to change them.
