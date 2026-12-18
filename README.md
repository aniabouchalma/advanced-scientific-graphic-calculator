<div align="center">
  <img src="public/lulu.svg" width="96" alt="Lulu, a little cat with a pink bow" />

# Lulu Calc 🎀

**A pocket scientific calculator with a graph you can touch.**

[English](docs/guide.md#english) · [Français](docs/guide.md#français) · [العربية](docs/guide.md#العربية)

React JSX · Zustand · Canvas · Offline PWA · MIT
</div>

## Try a little experiment 🌷

Enter `x^2-4` and press **Plot**. The pink and purple starter curves are sine and cosine. Tap their eyes to hide them and you’ll see the parabola cross the horizontal axis twice.

Open **Analyze**, select your new curve and choose **Root**. Enter `0` and `3` to find **2**. Try `-3` and `0` for the other root. Use the image button to save your graph as a PNG.

## What’s inside

| Feature | Try it |
| --- | --- |
| Scientific keypad | Switch to DEG for `sin(30)`, or RAD for `sin(π/6)`. Both give 0.5. |
| Second functions | Tap **2nd** for inverse and hyperbolic trig, combinations, permutations and more. |
| Graphs | Plot up to six functions, drag to pan, zoom, tap to trace, expand and export. |
| Numerical analysis | Estimate derivatives, signed definite integrals and bracketed roots. |
| Σ tools | Solve quadratics, explore a data set or generate an 11-row function table. |
| Personal touches | Choose rose or dark plum and switch between English, French and Arabic. |
| Local storage | Keep the last 50 calculations, memory, graph and preferences in this browser. |

No account, API key, database or external font service is required. All math runs on the device.

## Run locally

Use Node.js 22.12+ or Node.js 24 and npm.

```sh
git clone https://github.com/aniabouchalma/advanced-scientific-graphic-calculator.git
cd advanced-scientific-graphic-calculator
npm ci
npm run dev
```

Open the local address printed by Vite. For an installable production build, run the following commands.

```sh
npm test
npm run build
npm run preview
```

Serve **dist/** over HTTPS or localhost. Open the app online once and let the service worker finish installing. Use **Install** where supported. On iPhone, open Safari’s Share menu and choose **Add to Home Screen**.

## Notes on the math

Use a decimal point and a comma between function arguments. The expression engine works with real JavaScript numbers and displays up to 12 significant digits. The separate quadratic solver can show complex roots. Graphs and calculus tools use numerical samples, so check for gaps and singularities before interpreting a result.

## Explore the project

- [User guide in three languages](docs/guide.md)
- [Every file explained](docs/files.md)
- [React, Zustand and the math engine](docs/architecture.md)
- [Installation, caching and deployment](docs/pwa.md)
- [Testing and contributing](docs/testing.md)

Released under the [MIT License](LICENSE) © 2026 Annia Dev. Contributions are welcome. 🐾
