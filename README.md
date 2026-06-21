# 🎹 PocketTone Archive Pro v3.3 — GitHub Final

PocketTone Archive Pro is a browser-based **playable museum of eleven imaginary vintage pocket keyboards** from 1980–1991. It is pure HTML, CSS and JavaScript: **no frameworks, no build step, no external assets, no samples, no ROM dumps and no telemetry**. Every sound is synthesized live with the Web Audio API, so the project can run locally or on GitHub Pages.

> *"Digital edges, analog heart."* — Pocket CZ-101 catalog, 1984

---

## v3.3 Casio-inspired expansion

This build adds a larger, legally safer “Casio-inspired” archive without copying proprietary material:

- Added **5 new fictional tribute models**: Pocket MT-40, Pocket SK-1, Pocket CZ-101, Pocket CT-201 and Pocket HT-700.
- Expanded from **6 to 11 models**.
- Expanded to **29 synthesized voices**.
- Expanded to **22 built-in rhythm patterns**.
- Added **5 new demo songs**, written as original short note sequences.
- Added **5 new auto-skins** for the new models.
- Model switching now resets to the selected model’s default voice, rhythm, tempo and polyphony for a stronger authentic identity.
- Collector achievement now scales dynamically with the actual number of models.
- Added `package.json` and `tests/smoke-check.mjs` so GitHub users can run a no-dependency smoke test with `npm test`.

Important: model names and visual/sound direction are a fictional homage. This project is **not affiliated with Casio** and does not include Casio ROM data, factory samples, copyrighted songs or proprietary rhythms.

---

## Final hardening already included

- Input validation for imported songs, imported sequences, custom rhythm patterns, presets and saved `localStorage` state.
- Safer DOM rendering for user-generated song/preset names and imported note data.
- Safer note highlighting without CSS selector injection risk.
- Reset clears only PocketTone keys instead of wiping the entire origin storage.
- Mobile touch handling uses Pointer Events with fallback for older browsers.
- On-screen keys expose button roles and focus states for keyboard/accessibility support.
- Mobile layout: sticky control bar, horizontal overflow for dense controls, larger tap targets, safe-area support and reduced-motion handling.
- Basic Content Security Policy for static, self-contained GitHub Pages deployment.

---

## Features

- **Eleven fictional vintage keyboard models** with different keys, voices, rhythm sets, memory limits and visual casings.
- **Live Web Audio synthesis**: no audio samples or network calls.
- **Sequencer** with record, play, loop, quantize and four memory slots.
- **Lesson mode** with Watch, Slow, Follow, Practice and Challenge variants.
- **Song editor** for custom lessons, including JSON import/export.
- **Rhythm editor** with seven tracks and 8/12/16-step patterns.
- **Arcade learning mode** with lives, combos and high scores.
- **Editable sound presets** for ADSR, filter and vibrato parameters.
- **Museum panel**, achievements, skins and full-screen performance mode.

---

## Running locally

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

For GitHub Pages, commit the folder contents to a repository and enable Pages from the branch root.

---

## Test

```bash
npm test
```

The test is dependency-free. It checks JavaScript syntax, HTML ID references, CSS brace balance, CSP presence, offline/no-remote constraints, model registry integrity, missing voices, missing rhythms, missing demo songs and missing skin CSS.

---

## Keyboard shortcuts

```text
Low octave  (C4–B4):  Z S X D C V G B H N J M
High octave (C5–E6):  Q 2 W 3 E R 5 T 6 Y 7 U I 9 O 0 P
Octave shift:         [  ]   also ,  .
Exit performance:     Esc
```

Click/tap the on-screen keys too. Click a memory slot to **save**; shift-click to **load**.

---

## Files

| File | Role |
|------|------|
| `index.html` | Static markup, modals, accessibility metadata and CSP |
| `style.css` | Design tokens, skins, responsive/mobile layout and performance overlay |
| `app.js` | Audio, rhythm scheduler, sequencer, lessons, arcade, editors, presets, achievements and app controller |
| `tests/smoke-check.mjs` | No-dependency static smoke test for GitHub readiness |
| `package.json` | `npm test` convenience command |
| `AUDIT_REPORT.md` | Final audit summary and verification checklist |
| `SECURITY.md` | Security notes for a static offline/GitHub Pages app |
| `.gitignore` | Clean repository defaults |
| `.nojekyll` | Prevents GitHub Pages from applying Jekyll processing |

Local data uses only these keys: `pockettone_v3`, `pockettone_v3_songs`, `pockettone_v3_patterns`.

---

## License

MIT — see [LICENSE](LICENSE).
