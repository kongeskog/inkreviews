# InkReviews Store (`ReviewOS R 2.0.0`)

**Live site:** https://inkreviews.vercel.app/

Independent, good-natured interactive satire born in real time on [Mudita Community Forum Topic 16884](https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884) (not affiliated with Mudita Sp. z o.o. or any turtles).

## Highlights

- **Robotic Audio Edition (11 chapters, EN & PL):** Maximum-monotone Web Speech API narrator with 4 robotic voice presets, square-wave transmission chimes, and a pure Beep-Boop fallback synth.
- **Built-in Level Widget (Color Buzz Edition):** Interactive `-45.0°` to `+45.0°` spirit level that buzzes in forbidden rainbow RGB at `0.0°` (with `DeviceOrientationEvent` gyro support).
- **`🐢 Test on Turtle Shell` Rigid-Body Physics Mode (`/level` — https://inkreviews.vercel.app/level):** Standalone page & store widget with a 240 Hz fixed-timestep simulation of balancing a flat aluminum torpedo spirit level on a curved, living turtle carapace—complete with an unstable dorsal keel ridge, wet (`μ=0.11`) vs. dry (`μ=0.20`) stick/slip Coulomb friction, curious head-peeking turtle motion, optional Polish Turtle (`Żółw Staszek 🇵🇱`) mode, 2D free-fall stone-floor bounces with metallic clank audio, and a 3.0s hands-free `0.0°` challenge.
- **Turtle Spirit Level Avatar Ring Studio (`/ring` — https://inkreviews.vercel.app/ring):** Dedicated standalone page linked from the navbar using `@wander`’s original `1024×1024` transparent solidarity ring (`assets/turtle-spirit-level-ring.webp`) locally in-browser with drag-and-drop photo upload, zoom/pan framing, and `1024×1024` PNG export.
- **Full English / Polish (`PL · Polski`) Translation Toggle:** Every heading, catalog card, modal, physics HUD, and robotic audiobook chapter switches cleanly between English and Polish.
- **ReviewOS R 2.0.0 Hardware & OS Gags:** Physical `Offline+` toggle, simulated E-Ink ghosting + `Force Refresh`, Kalm vs. Standard launcher, fake USB-C ADB disable terminal (`ReviewOS R 1.6 Pure Friction Mode` + OTA 2.1 restore), obnoxious 4-color Google `G` banner/watermark/FAB purgeable via commit `MOK-8729`, EU grant crop comparator (`FENG.99.99-TURTLE-0001/26`), and recursive Depth N generator.

## Stack & Local Development

Zero build step, zero runtime dependencies, zero analytics, zero cookies—pure static HTML, CSS, and vanilla JS:

- `index.html` — Page shell and UI widgets
- `style.css` — E-Ink light/dark styling, ghosting, RGB buzz, and responsive layouts
- `app.js` — Catalog, i18n (`en`/`pl`), robotic TTS/Web Audio synth, rigid-body turtle shell physics engine, and interactive modals
- `assets/turtle-spirit-level-ring.webp` — `@wander`’s original Post #26 transparent solidarity ring
- `vercel.json` — Static headers

Run locally with any static server:

```bash
python3 -m http.server 8080
```

## License

Source code is licensed under the [MIT License](LICENSE). The bundled solidarity ring artwork (`assets/turtle-spirit-level-ring.webp`) was originally shared by `@wander` in [Mudita Forum Topic 16884, Post #26](https://forum.mudita.com/t/mudita-big-tech-but-make-it-calm-an-independent-investigation/16884/26) for community profile pictures.

