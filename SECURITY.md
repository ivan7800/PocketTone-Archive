# Security notes

PocketTone Archive Pro is a static, client-only app. It does not use a backend, cookies, analytics, external scripts or network APIs.

## Data storage

User-created songs, rhythms, presets, scores and settings are stored locally in `localStorage` under app-specific keys only. The reset button removes only those PocketTone keys.

## Import safety

JSON imports are validated and clamped before use:

- Notes must match a conservative musical note format.
- Durations, tempo, volume, tuning and timing values are bounded.
- Custom names are length-limited and rendered with `textContent` instead of unsafe HTML.
- Saved state is sanitized on startup to avoid crashes from corrupted storage.

## Content Security Policy

The project includes a static CSP in `index.html`. It allows only self-hosted scripts/styles and blocks objects/forms. Inline style is allowed because the app uses dynamic CSS sizing and a few inline legacy style attributes.

## Copyright / trademark boundary

The expanded model archive is a fictional tribute to vintage pocket keyboards. It does not include proprietary ROM data, factory samples, copyrighted songs or copied factory rhythm patterns. Casio and model-family references are only descriptive inspiration; this project is not affiliated with, endorsed by or sponsored by Casio.

## Known static-app limitations

A browser app cannot protect local device access like a backend-secured SaaS. Anyone with browser/devtools access can inspect local data. For a commercial multi-user product, add a backend, authentication, database rules, server-side validation and automated E2E tests.
